import bpy,sys,math,numpy as np,time,json
from mathutils import Vector,Euler
A=dict(a.split('=') for a in sys.argv[1:]);LAY='s';SPP=int(A.get('spp',48));SC=float(A.get('s',.33));OUT=A.get('out','t.png');BG=A.get('bg','yellow')
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
def col(h):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];return tuple((x/12.92 if x<.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
def mat(n,**k):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF']
    for a,v in k.items():b.inputs[a.replace('_',' ')].default_value=v
    return m,b
def mesh(n,m,loc=(0,0,0),rot=(0,0,0),sc=1,file=None):
    d=np.load(file or n+'.npz');V,F=d['V'],d['F'];me=bpy.data.meshes.new(n);me.vertices.add(len(V));me.vertices.foreach_set('co',V.ravel());me.loops.add(F.size);me.loops.foreach_set('vertex_index',F.ravel());me.polygons.add(len(F));me.polygons.foreach_set('loop_start',np.arange(0,F.size,3));me.update();me.validate()
    me.polygons.foreach_set('use_smooth',np.ones(len(F),bool));o=bpy.data.objects.new(n,me);S.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;o.scale=(sc,)*3;me.materials.append(m)
    md=o.modifiers.new('s','SMOOTH');md.factor=.5;md.iterations=4;return o
def lathe(n,prof,m,seg=160):
    V=[(r*math.cos(2*math.pi*i/seg),r*math.sin(2*math.pi*i/seg),z) for r,z in prof for i in range(seg)];k=len(prof)
    F=[(j*seg+i,j*seg+(i+1)%seg,((j+1)%k)*seg+(i+1)%seg,((j+1)%k)*seg+i) for j in range(k-1) for i in range(seg)]
    me=bpy.data.meshes.new(n);me.from_pydata(V,[],F);me.update();o=bpy.data.objects.new(n,me);S.collection.objects.link(o);me.materials.append(m)
    for p in me.polygons:p.use_smooth=True
    return o
# ---------- drink: rainbow by height with a swirl
dr,b=mat('drink',Roughness=.05,IOR=1.33,Transmission_Weight=.0,Coat_Weight=1,Coat_Roughness=.02,Subsurface_Weight=.2,Subsurface_Scale=.2);N=dr.node_tree.nodes;L=dr.node_tree.links
tc=N.new('ShaderNodeTexCoord');sep=N.new('ShaderNodeSeparateXYZ');no=N.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=1.15;no.inputs['Detail'].default_value=1.2;no.inputs['Distortion'].default_value=1.1
ma=N.new('ShaderNodeMath');ma.operation='MULTIPLY_ADD';ma.inputs[1].default_value=1.7;add=N.new('ShaderNodeMath');add.operation='ADD';mr=N.new('ShaderNodeMapRange');mr.inputs['From Min'].default_value=1.05;mr.inputs['From Max'].default_value=3.45
ra=N.new('ShaderNodeValToRGB');cr=ra.color_ramp;ST=[(0,'#ffb300'),(.13,'#ff5a1f'),(.28,'#ff1f7a'),(.43,'#d01cff'),(.57,'#5a2bff'),(.72,'#1a63ff'),(.95,'#0fb4ff')]
while len(cr.elements)<len(ST):cr.elements.new(.5)
for e,(p,c) in zip(cr.elements,ST):e.position=p;e.color=col(c)
cr.interpolation='B_SPLINE' if 0 else 'EASE'
L.new(tc.outputs['Object'],no.inputs['Vector']);L.new(tc.outputs['Object'],sep.inputs[0]);L.new(no.outputs[0],ma.inputs[0]);L.new(sep.outputs['Z'],ma.inputs[2]);L.new(ma.outputs[0],mr.inputs[0]);L.new(mr.outputs[0],ra.inputs[0]);L.new(ra.outputs[0],b.inputs['Base Color']);L.new(ra.outputs[0],b.inputs['Emission Color']);em=N.new('ShaderNodeMapRange');em.inputs['From Min'].default_value=2.0;em.inputs['From Max'].default_value=2.55;em.inputs['To Min'].default_value=.80;em.inputs['To Max'].default_value=.34;L.new(sep.outputs['Z'],em.inputs[0]);L.new(em.outputs[0],b.inputs['Emission Strength'])
mesh('drink',dr)
# ---------- glass
gl,_=mat('glass',Base_Color=(1,1,1,1),Roughness=.0,IOR=1.17,Transmission_Weight=1.0)
Rb,Rt,H=.70,1.0,2.25;w=lambda z:Rb+(Rt-Rb)*z/H;T=.075
pr=[(0,0)]+[(Rb+T-.10,0),(Rb+T-.03,.02),(Rb+T,.08)]+[(w(z)+T,z) for z in(.5,1,1.5,2.0,2.2)]+[(w(2.25)+T*.95,2.25),(w(2.25)+T*.5,2.285),(w(2.25)+T*.08,2.25)]+[(w(z)+.012,z) for z in(2.2,2.0,1.5,1,.5,.28)]+[(w(.2)-.05,.215),(0,.20)]
lathe('glass',pr,gl)
rim,_=mat('rim',Base_Color=(1,1,1,1),Roughness=.08,Emission_Color=(.9,.98,1,1),Emission_Strength=.55,Coat_Weight=1)
bpy.ops.mesh.primitive_torus_add(major_segments=200,minor_segments=20,major_radius=w(2.25)+T*.5,minor_radius=.040,location=(0,0,2.27));bpy.context.object.data.materials.append(rim);bpy.ops.object.shade_smooth()
import random;random.seed(4)
bb,_=mat('bub',Base_Color=(1,1,1,1),Roughness=.05,Emission_Color=(1,1,1,1),Emission_Strength=.95,Coat_Weight=1,Alpha=.72)
for i in range(46):
    z=random.uniform(.35,1.55);a=-math.pi/2+random.gauss(0,.62);r=w(z)-.004;q=random.choice([.012,.016,.022,.03,.042]);bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,radius=q,location=(r*math.cos(a),r*math.sin(a),z));o=bpy.context.object;o.data.materials.append(bb);bpy.ops.object.shade_smooth()
# ---------- jelly bear
def jelly(n,c,deep):
    m,b=mat(n,Base_Color=col(c),Roughness=.22,IOR=1.4,Transmission_Weight=.18,Subsurface_Weight=.7,Subsurface_Radius=(1,.35,.3),Subsurface_Scale=.22,Coat_Weight=.8,Coat_Roughness=.10,Emission_Color=col(c),Emission_Strength=.16);return m
C=json.loads(A.get('cam','null'))
BZ=2.62;bear=mesh('bear',jelly('bear','#ff2d55',0),loc=(0,-.02,BZ),rot=(math.radians(-6),math.radians(9),math.radians(8)),sc=1.28)
def child(o):o.parent=bear;return o
def ball(m,c,r,sq=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=32,radius=r,location=c);o=bpy.context.object;o.scale=sq;o.data.materials.append(m);bpy.ops.object.shade_smooth();return child(o)
bk,_=mat('eye',Base_Color=(.012,.004,.02,1),Roughness=.04,Coat_Weight=1);wh,_=mat('wh',Base_Color=(1,1,1,1),Emission_Color=(1,1,1,1),Emission_Strength=1.2);ng,_=mat('tongue',Base_Color=col('#ff8fa8'),Roughness=.2,Emission_Color=col('#ff8fa8'),Emission_Strength=.15);dk,_=mat('mouth',Base_Color=col('#5a0620'),Roughness=.3);ck,_=mat('cheek',Base_Color=col('#ff86a8'),Roughness=.3,Emission_Color=col('#ff86a8'),Emission_Strength=.2)
for s in(-1,1):
    ball(bk,(s*.205,-.372,.425),.098,(1,.55,1.14));ball(wh,(s*.205-.030,-.432,.47),.034,(1,.5,1));ball(wh,(s*.205+.026,-.425,.378),.017,(1,.5,1))
    ball(ck,(s*.34,-.318,.27),.062,(1,.35,.72))
ball(bk,(0,-.497,.315),.055,(1.3,.7,.85));ball(wh,(-.018,-.535,.335),.012,(1.4,.5,1));ball(dk,(0,-.425,.125),.105,(1.15,.35,.95));ball(ng,(0,-.452,.075),.066,(1.15,.35,.6))
# ---------- flying ice
rc,b=mat('rcube',Roughness=.04,Transmission_Weight=.2,Coat_Weight=1,IOR=1.31);N=rc.node_tree.nodes;L=rc.node_tree.links;tc=N.new('ShaderNodeTexCoord');wv=N.new('ShaderNodeTexGradient');mp=N.new('ShaderNodeMapping');mp.inputs['Rotation'].default_value=(.3,.6,.7);mp.inputs['Scale'].default_value=(1.25,)*3;mp.inputs['Location'].default_value=(.5,0,0);r2=N.new('ShaderNodeValToRGB');ST2=[(0,'#ff5a1f'),(.25,'#ff2f86'),(.5,'#c42bff'),(.75,'#2f7bff'),(1,'#2ff0e0')]
while len(r2.color_ramp.elements)<5:r2.color_ramp.elements.new(.5)
for e,(p,c) in zip(r2.color_ramp.elements,ST2):e.position=p;e.color=col(c)
L.new(tc.outputs['Object'],mp.inputs[0]);L.new(mp.outputs[0],wv.inputs[0]);L.new(wv.outputs[0],r2.inputs[0]);L.new(r2.outputs[0],b.inputs['Base Color']);L.new(r2.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=.12
# ---------- backdrop: a sun behind the glass
BGS=dict(yellow=[(0,'#fff27a'),(.35,'#ffd91a'),(1,'#ffa800')],teal=[(0,'#7ffff0'),(.4,'#14d3c5'),(1,'#008f9c')],pink=[(0,'#ffc1e0'),(.4,'#ff6fb5'),(1,'#e0247f')])
bm=bpy.data.materials.new('bg');bm.use_nodes=True;N=bm.node_tree.nodes;L=bm.node_tree.links;N.clear();o=N.new('ShaderNodeOutputMaterial');em=N.new('ShaderNodeEmission');tc=N.new('ShaderNodeTexCoord');se=N.new('ShaderNodeSeparateXYZ');le=N.new('ShaderNodeVectorMath');le.operation='LENGTH';rr=N.new('ShaderNodeValToRGB')
while len(rr.color_ramp.elements)<3:rr.color_ramp.elements.new(.5)
for e,(p,c) in zip(rr.color_ramp.elements,BGS[BG]):e.position=p;e.color=col(c)
dv=N.new('ShaderNodeMath');dv.operation='DIVIDE';dv.inputs[1].default_value=6.2
at=N.new('ShaderNodeMath');at.operation='ARCTAN2';mu=N.new('ShaderNodeMath');mu.operation='MULTIPLY';mu.inputs[1].default_value=11;sn=N.new('ShaderNodeMath');sn.operation='SINE';ss=N.new('ShaderNodeMapRange');ss.interpolation_type='SMOOTHSTEP';ss.inputs['From Min'].default_value=-.08;ss.inputs['From Max'].default_value=.08;ss.inputs['To Min'].default_value=.98;ss.inputs['To Max'].default_value=1.09
vm=N.new('ShaderNodeVectorMath');vm.operation='SCALE'
L.new(tc.outputs['Object'],se.inputs[0]);L.new(tc.outputs['Object'],le.inputs[0]);L.new(le.outputs['Value'],dv.inputs[0]);L.new(dv.outputs[0],rr.inputs[0]);L.new(se.outputs[0],at.inputs[1]);L.new(se.outputs[1],at.inputs[0]);L.new(at.outputs[0],mu.inputs[0]);L.new(mu.outputs[0],sn.inputs[0]);L.new(sn.outputs[0],ss.inputs[0]);L.new(rr.outputs[0],vm.inputs[0]);L.new(ss.outputs[0],vm.inputs['Scale']);L.new(vm.outputs[0],em.inputs[0]);L.new(em.outputs[0],o.inputs[0])
bpy.ops.mesh.primitive_plane_add(size=40,location=(0,5,2.3),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(bm);bpy.context.object.visible_diffuse=False
# ---------- light
W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(1,.97,.95,1);W.node_tree.nodes['Background'].inputs[1].default_value=.42
def area(loc,to,size,e,c=(1,1,1)):
    l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size,l.size_y=size;l.energy=e;l.color=c;o=bpy.data.objects.new('a',l);S.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();o.visible_camera=False
area((-3.4,-4.2,5.4),(0,0,2.1),(1.7,1.7),300);area((4.2,-2.2,3.0),(0,0,1.9),(1.0,3.6),130,(1,.93,.85));area((0,3.6,5.6),(0,0,2.4),(4,1.5),300,(1,1,1));area((-3.8,1.5,1.6),(0,0,1.4),(.8,3.2),200,(.75,.9,1))
# ---------- camera per format
CAM=dict(h=((0,-7.0,3.5),(-1.28,0,2.30),37,(1920,1080)),v=((0,-7.0,3.5),(0.02,0,1.60),43,(800,1200)),q=((0,-7.0,3.5),(.03,0,1.56),50,(800,800)),g=((0,-7.0,3.5),(-1.42,0,2.34),33.5,(1024,500)),s=((0,-7.0,3.5),(-.02,0,2.05),56,(1100,1100)),i=((0,-7.0,3.4),(.02,0,2.66),96,(1024,1024)))
p,t,f,(X,Y)=CAM[LAY]
if C:p,t,f=C
c=bpy.data.cameras.new('c');c.lens=f;co=bpy.data.objects.new('c',c);S.collection.objects.link(co);co.location=p;co.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler();co.rotation_euler.rotate_axis('Z',math.radians(float(A.get('roll','-7'))));S.camera=co
bpy.context.view_layer.update();MW=co.matrix_world.copy()
from mathutils import Matrix
B,PU,PK,GR,RD='#0560ff','#7414ff','#ff1a8c','#16bd38','#ff3b30'
# picture position (0-1 across, 0-1 down), distance, size, turn: shapes from the game's own trays
GEMS=dict(
 h=[('star',B,.115,.095,7.6,.74,(10,-18,14)),('fish',PU,.305,.085,8.0,.70,(0,12,-14)),('donut',PK,.475,.105,8.4,.62,(28,20,0)),('heart',GR,.915,.085,7.6,.74,(4,20,-10)),('cube',0,.945,.60,6.9,.80,(-24,8,38)),
    ('cube',0,.055,.94,6.6,.84,(-20,-14,30)),('heart',B,.20,.915,8.0,.50,(0,-18,16)),('fish',GR,.335,.955,7.2,.82,(0,-14,10)),('star',PK,.505,.90,7.8,.52,(14,16,-20)),('ball',PU,.925,.925,7.0,.56,(20,0,0)),('ball',PK,.022,.175,8.4,.44,(0,20,0))],
 v=[('star',B,.13,.075,7.4,.78,(10,-18,14)),('fish',PU,.46,.052,8.0,.74,(0,12,-14)),('heart',GR,.85,.10,7.4,.80,(4,20,-10)),('cube',0,.905,.455,6.9,.74,(-24,8,38)),('donut',PK,.085,.475,7.2,.72,(28,20,0)),
    ('ball',B,.95,.31,8.4,.42,(0,0,0)),('star',PU,.93,.965,7.4,.54,(12,14,-16)),('heart',PK,.055,.965,7.4,.54,(0,-16,14)),('ball',GR,.045,.175,8.6,.42,(0,0,0))],
 q=[('star',B,.105,.085,7.6,.72,(10,-18,14)),('heart',GR,.80,.07,7.4,.74,(4,20,-10)),('cube',0,.875,.455,6.9,.74,(-24,8,38)),('fish',PU,.095,.475,7.4,.74,(0,12,-14)),('donut',PK,.075,.79,7.2,.68,(28,20,0)),('star',PK,.925,.775,7.4,.62,(12,14,-16)),
    ('ball',PU,.955,.235,8.4,.42,(0,0,0)),('cube',0,.945,.965,7.2,.52,(-20,-14,30)),('heart',B,.055,.975,7.6,.50,(0,-16,14))],
 g=[('star',B,.085,.13,7.4,.70,(10,-18,14)),('fish',PU,.255,.095,8.0,.66,(0,12,-14)),('donut',PK,.425,.12,8.4,.60,(28,20,0)),('heart',GR,.945,.12,7.6,.62,(4,20,-10)),('cube',0,.925,.60,6.9,.72,(-24,8,38)),
    ('cube',0,.065,.90,6.8,.74,(-20,-14,30)),('heart',B,.21,.90,8.2,.48,(0,-18,16)),('fish',GR,.35,.93,7.4,.74,(0,-14,10)),('star',PK,.51,.89,7.8,.48,(14,16,-20)),('ball',PU,.90,.93,7.0,.50,(20,0,0))],i=[],s=[])
M=max(X,Y);mats={}
for sh,cc,u,v,D,k,rt in GEMS[LAY]:
    P=MW@Vector(((u-.5)*X/M*36/f*D,(.5-v)*Y/M*36/f*D,-D));m=rc if not cc else mats.setdefault(cc,jelly('g'+cc,cc,0));o=mesh(sh,m,sc=k)
    o.rotation_mode='QUATERNION';o.rotation_quaternion=MW.to_quaternion()@Euler((-math.pi/2,0,0)).to_quaternion()@Euler([math.radians(a) for a in rt]).to_quaternion();o.location=P
    if sh=='fish':
        for q,(mm,r,l) in enumerate(((bk,.055,(-.27,-.135,.05)),(wh,.018,(-.285,-.185,.07)))):e=ball(mm,l,r,(1,.6,1));e.parent=o
c.dof.use_dof=False;c.dof.focus_distance=6.9;c.dof.aperture_fstop=1.6
S.render.engine='CYCLES';y=S.cycles;y.samples=SPP;y.use_denoising=True;y.denoiser='OPENIMAGEDENOISE';y.max_bounces=10;y.transmission_bounces=8;y.glossy_bounces=4;y.diffuse_bounces=3;y.caustics_reflective=False;y.caustics_refractive=False;y.sample_clamp_indirect=6;y.use_adaptive_sampling=True;y.adaptive_threshold=.02
full=bear.copy();full.data=bear.data.copy();S.collection.objects.link(full);kids=[]
for k in [o for o in bpy.data.objects if o.parent==bear]:
    q=k.copy();q.data=k.data;S.collection.objects.link(q);q.parent=full;kids.append(q)
if 1:
    import bmesh;bmm=bmesh.new();bmm.from_mesh(bear.data);bmesh.ops.delete(bmm,geom=[v for v in bmm.verts if v.co.z<-.44],context='VERTS');bmm.to_mesh(bear.data);bmm.free()
S.view_settings.view_transform='Standard';S.view_settings.look='None';S.render.resolution_x=round(X*SC);S.render.resolution_y=round(Y*SC);S.render.resolution_percentage=100;S.render.film_transparent=False;S.render.filepath=__import__('os').path.abspath(OUT);S.render.image_settings.file_format='PNG'

S.render.film_transparent=True;S.render.image_settings.color_mode='RGBA'
drink=bpy.data.objects['drink'];bubs=[o for o in S.objects if o.data and getattr(o.data,'materials',None) and o.data.materials and o.data.materials[0].name=='bub'];torus=[o for o in S.objects if o.data and getattr(o.data,'materials',None) and o.data.materials and o.data.materials[0].name=='rim']
glass=bpy.data.objects['glass'];plane=[o for o in S.objects if o.data and getattr(o.data,'materials',None) and o.data.materials and o.data.materials[0].name=='bg'][0];plane.visible_camera=False
calm=lathe('calm',[(0,.21)]+[(Rb+(Rt-Rb)*z/H+.004-(.05 if z<.23 else 0),z) for z in(.21,.27,.5,1,1.4,1.62)]+[(0,1.62)],dr)
for p in calm.data.polygons:p.use_smooth=abs(p.normal.z)<.8
bk_=[bear]+[o for o in S.objects if o.parent==bear];fl_=[full]+kids
def show(objs,on):
    for o in objs:o.hide_render=not on
def go(n,spp):
    t0=time.time();y.samples=spp;S.render.filepath=__import__('os').path.abspath('L_'+n+'.png');bpy.ops.render.render(write_still=True);print('LAYER',n,round(time.time()-t0),flush=True)
parts=A.get('parts','glass,full,splash,front,bear,dive,gems').split(',');q=int(A.get('spp',70))
ALL=[drink,calm,glass]+bubs+torus+bk_+fl_
def only(*g):
    show(ALL,False)
    for x in g:show(x,True)
if 'glass' in parts:only([glass],torus);go('glass',q)
if 'full' in parts:only([glass,calm],torus,bubs);go('full',q)
if 'splash' in parts:only([glass,drink],torus,bubs);go('splash',q)
if 'front' in parts:
    only([glass,drink],torus,bubs,bk_)
    for o in bk_:o.is_holdout=True
    go('front',q)
    for o in bk_:o.is_holdout=False
if 'bear' in parts:
    only([glass,drink],torus,bubs,bk_)
    for o in [glass,drink]+torus+bubs:o.visible_camera=False
    go('bear',q)
    for o in [glass,drink]+torus+bubs:o.visible_camera=True
if 'dive' in parts:only(fl_);go('dive',q)
if 'gems' in parts:
    S.render.resolution_x=S.render.resolution_y=round(320*SC);c.lens=36*6.9/1.42
    P=MW@Vector((0,0,-6.9))
    for n,sh,cc,rt in [('star','star',B,(10,-18,14)),('fish','fish',PU,(0,12,-14)),('donut','donut',PK,(28,20,0)),('heart','heart',GR,(4,20,-10)),('cube','cube',0,(26,-10,-34)),('starp','star',PK,(14,16,-20)),('ball','ball',PU,(20,0,0))]:
        only();o=mesh(sh,rc if not cc else jelly('z'+n,cc,0),sc=1);o.rotation_mode='QUATERNION';o.rotation_quaternion=MW.to_quaternion()@Euler((-math.pi/2,0,0)).to_quaternion()@Euler([math.radians(a) for a in rt]).to_quaternion();o.location=P;ex=[]
        if sh=='fish':
            for mm,r,l in((bk,.055,(-.27,-.135,.05)),(wh,.018,(-.285,-.185,.07))):e=ball(mm,l,r,(1,.6,1));e.parent=o;ex.append(e)
        go('g_'+n,q)
        for k in [o]+ex:bpy.data.objects.remove(k)
print('ALLDONE')
