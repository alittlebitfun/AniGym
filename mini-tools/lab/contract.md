# 3D pose contract

Each pose is a plain object. All distances metres, angles radians. +Y up, -Z forward. Pairs are [left,right], s=-1 left/+1 right. All positions WORLD. The renderer mirrors the entire group for the second side. All angles WORLD except chest/head.

```js
{
 hip:[0,.94,0], // root required. internal leg sockets s*.077,-.04,.0035. Shoulder at s*.109,.363,.014 relative hips when upright, neck .406, head .478, scalp .69.
 rot:[0,0,0], // hips absolute Euler XYZ (X negative tilts forward, +PI/2 supine). OR a single angle for X.
 chest:0, head:0, spine:0, // optional local relative Euler XYZ or number for X.
 feet:[[x,y,z],...], // both required ankle positions. ankle y=.137 planted, toe extends -.16 heel +.08.
 knees:[[x,y,z],...], // optional knee POLE WORLD point, defaults toward rotated -Z. lengths .353,.415. IK.
 shoes:[0,0], // pair absolute Euler XYZ (or X only number). Neutral [0,0,0].
 wrists:[[x,y,z],...], // required wrist targets (upper arm .219, fore .214). IK.
 elbows:[[x,y,z],...], // strongly recommended POLE point toward which to bend from shoulder-wrist line.
 hands:[[x,y,z],...], // optional WORLD DIRECTION vectors for fingertips, default continues forearm. length .16
 palms:[[x,y,z],...], // optional WORLD DIRECTION of palm normal, default inward [-s,0,0].
 punch:[0,1], // optional left and right straight punch extension from guard to contact (0–1).
 curl:0.2, // finger bend radians 0=open 1=closed or pair
 shoulders:[[0,0,0],[0,0,0]], // optional local XYZ displacement per shoulder, small
 chair:[x,y,z,angleY], // optional xyz seat TOP center, by default faces -Z, W .46, depth .44, backrest at local z+.19 up to y+.45
 wall:-.6, // optional wall z plane
 towel:true, // links wrists to feet
 mat:true, // automatically true for floor group, please also use for 3848
 target:[0,.82,0], // optional camera aim, preferred for horizontal poses
 radius:1.06, // orthographic MIN half height in metres (includes 10% margin at top and bottom)
 width:.72, // optional min half width including margin when at suggested angle; defaults .74 or 1.13 mat
 yaw:0.65, pitch:.16, // optional ideal camera yaw=0 front, +1.57 side from +X, 3.14 back, pitch elevation radians. mat default 1.22,.45
}
```

Each of the stand, chair and floor functions returns null for unsupported IDs.
