"""Convert the VRoid male bind pose to the workout rig's metre scale."""
from struct import pack_into, unpack_from

def fit(a, access, views, chunks, brows, temples):
    # Align hips at .944 m and ankles at .137 m. All bind axes in this
    # CC0 sample are parallel. Keep shoulders wider than the female coach.
    scale, lift = .91, .0265
    for n in a['nodes']:
        assert n.get('rotation',[0,0,0,1]) == [0,0,0,1]
        if 'translation' in n:
            n['translation']=[c*scale for c in n['translation']]
            if n['name']=='J_Bip_C_Hips': n['translation'][1]+=lift
    def ramp(v,lo,hi):
        t=max(0,min(1,(v-lo)/(hi-lo)))
        return t*t*(3-2*t)
    done=set()
    def rows(i,size):
        if i in done: return
        done.add(i)
        acc=access[i]
        v=views[acc['bufferView']]
        assert acc['componentType']==5126
        start=v['byteOffset']+acc.get('byteOffset',0)
        for j in range(acc['count']):
            yield start+j*v.get('byteStride',size)
    for skin in a['skins']:
        for j,off in enumerate(rows(skin['inverseBindMatrices'],64)):
            x,y,z=unpack_from('<3f',chunks,off+48)
            root=a['nodes'][skin['joints'][j]]['name']=='Root'
            pack_into('<3f',chunks,off+48,x*scale,y*scale-(0 if root else lift),z*scale)
    # Expand the existing brow texture about its alpha centreline, leaving
    # the upper lid, facial geometry and expression targets unchanged.
    uv=a['meshes'][0]['primitives'][0]['attributes']['TEXCOORD_0']
    for j,off in enumerate(rows(uv,8)):
        if j in brows:
            u,v=unpack_from('<2f',chunks,off)
            t=min(u,1-u)
            mid=.528+1.96*(t-.285)**2
            pack_into('<2f',chunks,off,u,mid+(v-mid)/2.25)
    for mesh in a['meshes']:
        for prim in mesh['primitives']:
            for delta,attrs in enumerate([prim['attributes'],*prim.get('targets',[])]):
                if 'POSITION' not in attrs:continue
                i=attrs['POSITION']
                points=[]
                for j,off in enumerate(rows(i,12)):
                    x,y,z=unpack_from('<3f',chunks,off)
                    x,y,z=x*scale,y*scale+(0 if delta else lift),z*scale
                    if mesh is a['meshes'][2] and not delta and j in temples:
                        # Fan out just the lower ends of the existing locks.
                        # The shared roots, fringe and crown stay in place.
                        tip=1-ramp(y,1.448,1.524)
                        inner=temples[j] in (51,64)
                        sign=1 if x>0 else -1
                        # Keep volume in the middle of the lock as it tapers.
                        arc=tip*(1-tip)*4
                        x+=sign*(tip*(-.0015 if inner else .004)+.0018*arc)
                        z-=arc*(.004 if inner else .001)
                        z-=tip*(.005 if inner else .003)
                        y-=tip*(.008 if inner else .004)
                    if mesh is a['meshes'][1] and not delta:
                        # Give the training fabric ease through the torso, thighs
                        # and sleeves, fading into the neckline and bare arms.
                        u=abs(x)
                        torso=ramp(y,.93,1.18)*(1-ramp(y,1.31,1.36))*(1-ramp(u,.098,.165))
                        x*=1+.125*torso
                        z*=1+.14*torso
                        sleeve=ramp(u,.106,.18)*(1-ramp(u,.26,.51))*ramp(y,1.16,1.24)
                        y+=(y-1.303)*.20*sleeve
                        z+=.16*sleeve*z
                        pants=ramp(y,.14,.23)*(1-ramp(y,.87,1.04))
                        x+=.19*pants*(x-(.052 if x>0 else -.052))*ramp(u,.014,.065)
                        z+=.22*pants*(z-.01)
                    pack_into('<3f',chunks,off,x,y,z)
                    points.append(unpack_from('<3f',chunks,off))
                if points:
                    access[i].update(min=list(map(min,zip(*points))),max=list(map(max,zip(*points))))
