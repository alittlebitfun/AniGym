"""Fit the jacket across the ribcage while preserving the rig and UV seams."""
import math
import struct

def fit(prim, access, views, chunks):
    def rows(index,fmt):
        a=access[index]
        start=views[a['bufferView']]['byteOffset']+a.get('byteOffset',0)
        return [start+i*struct.calcsize(fmt) for i in range(a['count'])]
    def sub(a,b):return tuple(i-j for i,j in zip(a,b))
    def mix(a,b,k):return tuple(i+(j-i)*k for i,j in zip(a,b))
    def smooth(lo,hi,v):
        t=min(1,max(0,(v-lo)/(hi-lo)))
        return t*t*(3-2*t)
    def norm(a):return math.sqrt(sum(i*i for i in a))
    def unit(a):return tuple(v/max(norm(a),1e-9) for v in a)
    def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])

    pos=rows(prim['attributes']['POSITION'],'<3f')
    normals=rows(prim['attributes']['NORMAL'],'<3f')
    fmt={5123:'<H',5125:'<I'}[access[prim['indices']]['componentType']]
    indices=[struct.unpack_from(fmt,chunks,i)[0] for i in rows(prim['indices'],fmt)]
    lookup={};points={};alias={}
    for i in sorted(set(indices)):
        point=struct.unpack_from('<3f',chunks,pos[i])
        alias[i]=lookup.setdefault(tuple(round(v,6) for v in point),i)
        points[alias[i]]=point
    weight={}
    for i,(x,y,z) in points.items():
        k=smooth(1.093,1.168,y)*(1-smooth(1.235,1.305,y))*smooth(.001,.079,-z)*(1-smooth(.091,.125,abs(x)))
        if k:weight[i]=k
    faces=[];neighbors={i:set() for i in weight}
    for offset in range(0,len(indices),3):
        tri=[alias[i] for i in indices[offset:offset+3]]
        if not any(i in weight for i in tri):continue
        faces.append(tri)
        for i in tri:
            if i in weight:neighbors[i].update(j for j in tri if j!=i)
    # Relax the fabric over both sides as a single surface. Retain the
    # neckline, waist, sleeve attachment and all original bone influences.
    for _ in range(6):
        updated={}
        for i,k in weight.items():
            ring=neighbors[i]
            center=tuple(sum(points[j][d] for j in ring)/len(ring) for d in range(3))
            updated[i]=mix(points[i],center,.48*k)
        points.update(updated)
    # Radial projection onto a softly domed cross-section bridges the front
    # panels of the zipped jacket without moving the underarm or cap sleeve.
    for i,k in weight.items():
        x,y,z=points[i]
        bulge=math.exp(-((y-1.207)/.061)**2)
        width=.103+.009*bulge
        depth=.111+.014*bulge-.046*smooth(1.20,1.307,y)
        radius=((abs(x)/width)**2.45+(abs(z)/depth)**2.45)**(1/2.45)
        points[i]=mix((x,y,z),(x/radius,y,z/radius),.94*k)
    sums={i:[0.,0.,0.] for i in weight}
    for i,j,k in faces:
        a,b,c=points[i],points[j],points[k]
        face=unit(cross(sub(b,a),sub(c,a)))
        for v in [i,j,k]:
            if v in sums:
                for d in range(3):sums[v][d]+=face[d]
    for i,v in alias.items():
        if v not in weight:continue
        struct.pack_into('<3f',chunks,pos[i],*points[v])
        old=struct.unpack_from('<3f',chunks,normals[i])
        normal=unit(mix(old,unit(sums[v]),smooth(0,.55,weight[v])))
        struct.pack_into('<3f',chunks,normals[i],*normal)
