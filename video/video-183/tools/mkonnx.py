import zipfile,pickle,numpy as np,onnx,io
from onnx import helper as H,numpy_helper as N,TensorProto as T
import os;S=os.environ['WORK'].rstrip('/')+'/'
class U(pickle.Unpickler):
    def find_class(s,m,n):
        if n=='_rebuild_tensor_v2': return lambda st,off,size,stride,*a:np.frombuffer(st,np.float32)[off:off+int(np.prod(size))].reshape(size)
        if n=='OrderedDict':
            from collections import OrderedDict;return OrderedDict
        if n.endswith('Storage'): return n
        raise Exception(m+n)
    def persistent_load(s,p): assert p[1]=='FloatStorage';return z.read('archive/data/'+p[2])
z=zipfile.ZipFile(S+'esr.pth')                       # the network's weights, read without torch
sd=U(io.BytesIO(z.read('archive/data.pkl'))).load();sd=sd.get('params',sd)
ini=[];nodes=[];x='in'
for i in range(0,67):
    w=sd[f'body.{i}.weight'];ini.append(N.from_array(np.array(w) if w.ndim==4 else np.array(w).reshape(-1,1,1),f'w{i}'))
    if w.ndim==4: ini.append(N.from_array(np.array(sd[f'body.{i}.bias']),f'b{i}'));nodes.append(H.make_node('Conv',[x,f'w{i}',f'b{i}'],[f'x{i}'],pads=[1]*4,kernel_shape=[3,3]))
    else: nodes.append(H.make_node('PRelu',[x,f'w{i}'],[f'x{i}']))
    x=f'x{i}'
ini.append(N.from_array(np.array([1,1,4,4],np.float32),'sc'))
nodes+=[H.make_node('DepthToSpace',[x],['up'],blocksize=4,mode='CRD'),H.make_node('Resize',['in','','sc'],['near'],mode='nearest',coordinate_transformation_mode='asymmetric',nearest_mode='floor'),H.make_node('Add',['up','near'],['out'])]
g=H.make_graph(nodes,'g',[H.make_tensor_value_info('in',T.FLOAT,[1,3,None,None])],[H.make_tensor_value_info('out',T.FLOAT,[1,3,None,None])],ini)
onnx.save(H.make_model(g,opset_imports=[H.make_opsetid('',17)],ir_version=9),S+'esr.onnx')
