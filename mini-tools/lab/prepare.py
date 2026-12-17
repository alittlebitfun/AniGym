"""Extract a gym-ready GLB from pixiv HairSample (CC0). No VRM runtime needed."""
import json,struct,sys,hashlib
from pathlib import Path
raw=Path(sys.argv[1]).read_bytes()
digest=hashlib.sha256(raw).hexdigest()
male=digest=='7aeca142dabbc26ba0f5b9c998c8f3cb6df341287d67788427ac837223785a3f'
assert male or digest=='adfd242317aaabc773f31f7fff7b013979fbb5baa47e97427a78913d9cb4e979'
length=int.from_bytes(raw[12:16],'little')
a=json.loads(raw[20:20+length])
assert a['extensions']['VRM']['meta']['licenseName']=='CC0'
bin0=raw[28+length:]
def data(i):
    v=a['bufferViews'][i]; offset=v.get('byteOffset',0)
    return bin0[offset:offset+v['byteLength']]
def merge(sub):
    first=sub[0].copy()
    assert all(p['attributes']==first['attributes'] and p['material']==first['material'] for p in sub)
    idx=[a['accessors'][p['indices']] for p in sub]
    part=b''.join(data(m['bufferView'])[:m['count']*{5123:2,5125:4}[m['componentType']]] for m in idx)
    old=idx[0]
    old.update(count=sum(m['count'] for m in idx))
    old.pop('min',None);old.pop('max',None)
    new[old['bufferView']]=part
    return first
new={}
face,body,hair=a['meshes']
# One skinned workout suit replaces the loose garments. Retain shoes, face and fingers.
body['primitives']=[merge(body['primitives'][:4]),body['primitives'][-1]]
if male:
    locks=hair['primitives']
    # The pinned VRoid sample has two mirrored pairs just in front of
    # the ears. Keep the original lock membership before merging draws.
    def vertices(prim):
        acc=a['accessors'][prim['indices']]
        fmt={5123:'H',5125:'I'}[acc['componentType']]
        return struct.unpack_from('<%d%s'%(acc['count'],fmt),data(acc['bufferView']),acc.get('byteOffset',0))
    temples={i:j for j in (51,52,64,65) for i in vertices(locks[j])}
    brows=set(vertices(face['primitives'][0]))
    brow=a['materials'][face['primitives'][0]['material']]
    assert 'FaceBrow' in brow['name']
    color=brow['pbrMetallicRoughness']['baseColorFactor']
    color[:3]=[c*.68 for c in color[:3]]
    accent={0}
    front=merge([p for i,p in enumerate(locks) if i in accent])
    hair['primitives']=[merge([p for i,p in enumerate(locks) if i not in accent]),front]
    a['materials'].append(dict(a['materials'][front['material']],name='Male_Hair_Streak'))
    front['material']=len(a['materials'])-1
else:
    hair['primitives']=[merge(hair['primitives'][6:])]
for p in face['primitives']:
    if male:
        # Keep the sample's native neutral lips and closed-mouth expression.
        names=[name.rsplit('Fcl_',1)[-1] for name in p['extras']['targetNames']]
        keys=['EYE_Close','MTH_Natural','MTH_Close']
        p['targets']=[p['targets'][names.index(key)] for key in keys]
        p['extras']['targetNames']=['blink','natural','closed']
    else:
        p['targets']=[p['targets'][i] for i in (12,1)]
        p['extras']['targetNames']=['blink','smile']
for m in a['materials']:
    m.pop('extensions',None)
    for key in ['emissiveTexture','normalTexture','occlusionTexture']:m.pop(key,None)
    if any(k in m['name'] for k in ['_Body_','_Tops_','_Hair_','Shoes_']) or (male and '_Bottoms_' in m['name']):m['pbrMetallicRoughness'].pop('baseColorTexture',None)
title=a['extensions']['VRM']['meta']['title']
a.pop('extensions');a.pop('extensionsUsed',None)
a['asset']={'version':'2.0','copyright':title+' / pixiv VRoid Studio - CC0 1.0; adapted for openGym Mini'}
# Compact the buffers and keep only referenced glTF data.
views=[];access=[];images=[];textures=[];chunks=bytearray();seen={}
def ref(obj,k,table,output,visit):
    i=obj[k]
    if (table,i) not in seen:
        item=a[table][i];visit(item,i)
        seen[(table,i)]=len(output);output.append(item)
    obj[k]=seen[(table,i)]
def view(d,i):
    b=new[i] if i in new else data(i)
    d.update(byteLength=len(b),byteOffset=len(chunks))
    chunks.extend(b);chunks.extend(bytes(-len(b)%4))
def buf(d,i):
    ref(d,'bufferView','bufferViews',views,view)
def acc(d,k):
    ref(d,k,'accessors',access,buf)
def tex(d,i):
    ref(d,'source','images',images,buf)
for s in a['skins']:acc(s,'inverseBindMatrices')
for m in a['meshes']:
    for p in m['primitives']:
        acc(p,'indices')
        for attrs in [p['attributes'],*p.get('targets',[])]:
            for key in attrs:acc(attrs,key)
for m in a['materials']:
    im=m['pbrMetallicRoughness'].get('baseColorTexture')
    if im:ref(im,'index','textures',textures,tex)
if male:
    from male_fit import fit
    fit(a,access,views,chunks,brows,temples)
else:
    from jacket import fit
    fit(body["primitives"][0],access,views,chunks)
a.update(buffers=[{'byteLength':len(chunks)}],textures=textures,images=images,bufferViews=views,accessors=access)
def chunk(tag,b):
    return struct.pack('<I4s',len(b),tag)+b
j=json.dumps(a,separators=(',',':')).encode()
body=chunk(b'JSON',j+b' '*(-len(j)%4))+chunk(b'BIN\0',chunks)
Path(sys.argv[2]).write_bytes(struct.pack('<4sII',b'glTF',2,len(body)+12)+body)
