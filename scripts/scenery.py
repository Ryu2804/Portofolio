"""Generate pixel-art scenery paths for components/Scenery.tsx."""
import math, sys
K,C,B,P,D,L="#413333","#f2765e","#315b8c","#f5ebdd","#23436a","#9fb2c8"
N="#2b2121"  # night page background (globals.css --color-surface at night)

def paths(grid):
    """grid: dict (x,y)->color. Returns {color: pathdata} with row run-length rects."""
    by={}
    for (x,y),c in grid.items(): by.setdefault(c,set()).add((x,y))
    out={}
    for c,pts in by.items():
        rows={}
        for x,y in pts: rows.setdefault(y,[]).append(x)
        d=[]
        for y in sorted(rows):
            xs=sorted(rows[y]); s=xs[0]; p=s
            for x in xs[1:]+[None]:
                if x is not None and x==p+1: p=x; continue
                d.append(f"M{s} {y}h{p-s+1}v1h-{p-s+1}z")
                if x is not None: s=p=x
        out[c]="".join(d)
    return out

def sprite(art,legend,ox=0,oy=0,grid=None):
    grid=grid if grid is not None else {}
    for y,row in enumerate(art):
        for x,ch in enumerate(row):
            if ch in legend: grid[(ox+x,oy+y)]=legend[ch]
    return grid

def cloud(cx,cy,blobs,grid):
    """Union of circles, cream fill, blue outline, with a 祥云 curl."""
    inside=set()
    for dx,dy,r in blobs:
        for y in range(cy+dy-r,cy+dy+r+1):
            for x in range(cx+dx-r,cx+dx+r+1):
                if (x-cx-dx)**2+(y-cy-dy)**2<=r*r+r*0.6: inside.add((x,y))
    flat=max(y for x,y in inside)-1
    inside={(x,y) for x,y in inside if y<=flat}  # flat cloud base
    for x,y in inside:
        edge=any((x+a,y+b) not in inside for a,b in((1,0),(-1,0),(0,1),(0,-1)))
        grid[(x,y)]=B if edge else P
    # curl inside the biggest blob
    dx,dy,r=max(blobs,key=lambda b:b[2])
    curl=[".BBBB.",
          "B....B",
          "B.BB.B",
          "B.B..B",
          "B..BB.",
          ".B...."]
    sprite(curl,{"B":B},ox=cx+dx-3,oy=cy+dy-3,grid=grid)
    return grid

def outlined(inside,W,wrap=True):
    """Pixels of `inside` touching open sky above or beside them (tile wraps in x)."""
    has=lambda x,y: ((x%W if wrap else x),y) in inside
    return {(x,y) for x,y in inside if not(has(x,y-1) and has(x-1,y) and has(x+1,y))}

def mountains(night=False):
    """Tileable range (repeats in x), so no viewport width can cut a peak at the seam."""
    W,H=320,100
    g={}
    def ridge(peaks,x):
        h=0
        for px,ph,s in peaks:
            d=abs(x-px); h=max(h,ph-min(d,W-d)*s)
        # stair-step the slope for pixel feel
        return int(h)//2*2
    back=[(18,62,0.9),(78,74,0.8),(140,58,1.0),(196,70,0.85),(262,64,0.9),(312,72,0.8)]
    front=[(44,48,1.1),(112,40,1.2),(166,36,1.1),(236,56,1.0),(300,38,1.2)]
    # sun / moon: between two peaks, right of the hero text, so nothing covers it
    cx,cy,r=SKY
    for y in range(H):
        for x in range(W):
            if (x-cx)**2+(y-cy)**2<=r*r+r*0.6: g[(x,y)]=P if night else C
    if night:
        for mx,my,mr in ((cx-4,cy-4,3),(cx+5,cy+1,2)):
            for y in range(my-mr,my+mr+1):
                for x in range(mx-mr,mx+mr+1):
                    if (x-mx)**2+(y-my)**2<=mr*mr+mr*0.6: g[(x,y)]=L
    for x in range(W):
        for y in range(H-ridge(back,x),H): g[(x,y)]=L
    hill={(x,y) for x in range(W) for y in range(H-max(ridge(front,x),26),H)}
    edge=outlined(hill,W)
    for q in hill: g[q]=K if q in edge else B
    # pagoda on the 236 peak
    pag=["....K....",
         "...KKK...",
         ".CCCCCCC.",
         "C.KK.KK.C",
         "..KKKKK..",
         "CCCCCCCCC",
         "..KK.KK..",
         "..KKKKK..",
         "CCCCCCCCC",
         ".KK.K.KK.",
         ".KKKKKKK."]
    sprite(pag,{"K":K,"C":C},ox=232,oy=H-56-len(pag)+1,grid=g)
    return W,H,g
SKY=(262,27,12)

def stars():
    """Tileable night sky, so stars fill the hero at any height."""
    W,H=160,100
    g={}
    seed=7
    while len(g)<20:
        seed=(seed*1103515245+12345)%2**31; x=(seed>>8)%W
        seed=(seed*1103515245+12345)%2**31; y=(seed>>8)%H
        # keep stars apart (tile wraps), so none clump into a visible repeat
        far=all(math.hypot(min(abs(x-a),W-abs(x-a)),min(abs(y-b),H-abs(y-b)))>=16 for a,b in g)
        if far: g[(x,y)]=P
    return W,H,g

def cloud_sprite(blobs):
    """One cloud cropped to its own bounds, placed whole by Scenery.tsx."""
    g=cloud(50,50,blobs,{})
    x0=min(x for x,_ in g); y0=min(y for _,y in g)
    g={(x-x0,y-y0):c for (x,y),c in g.items()}
    return max(x for x,_ in g)+1,max(y for _,y in g)+1,g

LANTERN=["....K....",
         "....K....",
         "..KKKKK..",
         ".KCKCKCK.",
         "KCPKCKCCK",
         "KCPKCKCCK",
         "KCCKCKCCK",
         "KCCKCKCCK",
         "KCCKCKCCK",
         ".KCKCKCK.",
         "..KKKKK..",
         "...C.C...",
         "...C.C...",
         "....C...."]
KOI=["......CC..........",
     "....CCCCC.........",
     "..CCPPPCCCCC...CC.",
     ".CKPPCCCCPPCCCCCC.",
     "CCCPPCCCCPPCCC.CCC",
     ".CCCCCCCCCCCCCCCC.",
     "..CCCCCCCCCC...CC.",
     "....CCCCC.........",
     "......CC.........."]

# 2-frame sprite sheet (wings up | wings level), animated with steps(2) in CSS
BIRD=["K.......K.........",
      ".K.....K..........",
      "..KK.KK..KKKK.KKKK",
      "....K........K...."]

def waves():
    """Tileable 海水 strip: staggered arcs, each row in front of the last, whole
    crests on top and foam scallops resting on the open sea below."""
    W,H=32,28
    r=8
    rows=[(9,0,D),(15,8,B),(21,0,B)]  # base y, x offset, fill
    g={}
    for base,off,fill in rows:
        for y in range(H):
            for x in range(W):
                for c in range(off-16,W+17,16):
                    # arc centres sit between pixels, so arcs are symmetric
                    d=math.hypot(x+.5-c,y+.5-base)
                    if y<base and d<=r:
                        g[(x,y)]=P if d>r-1.2 else (L if 3<d<=4.1 else fill)
                if y>=base: g[(x,y)]=B
    for q in outlined(set(g),W): g[q]=K
    return W,H,g

def cloud_sea(fill=P, edge=K):
    """Tileable 祥云 bank: cream puffs over transparent sky, solid cream base (= paper section)."""
    W,H=80,30
    g={}
    puffs=[(6,16,7),(18,12,8),(31,17,6),(42,10,9),(56,15,7),(68,11,8),(80,16,7),(86,12,8)]
    inside=set()
    for cx,cy,r in puffs:
        for k in (-W,0,W):
            for y in range(H):
                for x in range(W):
                    if (x-cx-k)**2+(y-cy)**2<=r*r+r*0.6: inside.add((x,y))
    # each column solid from its highest puff pixel down, so no gaps between puffs
    for x in range(W):
        top=min([y for (px,y) in inside if px==x]+[19])
        for y in range(top,H): inside.add((x,y))
    rim=outlined(inside,W)
    for q in inside: g[q]=edge if q in rim else fill
    # curls on the larger puffs
    curl=[".BBBB.","B....B","B.BB.B","B.B..B","B..BB.",".B...."]
    for cx,cy,r in puffs:
        if r>=8 and 0<=cx<W-4: sprite(curl,{"B":B},ox=cx-3,oy=cy-2,grid=g)
    return W,H,g

def emit(name,W,H,g):
    ps=paths(g)
    order=[N,L,C,B,D,K,P]
    body="".join(f'<path fill="{c}" d="{ps[c]}"/>' for c in order if c in ps)
    return name,W,H,body

if __name__=="__main__":
    # usage: python3 scripts/scenery.py public/scenery
    import os
    out=sys.argv[1]
    for n,(W,H,g) in {
        "mountains":mountains(),
        "stars":stars(),
        "cloud-a":cloud_sprite([(0,0,6),(7,-3,7),(15,0,5)]),
        "cloud-b":cloud_sprite([(0,0,5),(6,-3,6),(13,0,4)]),
        "cloud-sea":cloud_sea(),
        "mountains-night":mountains(night=True),
        "cloud-sea-night":cloud_sea(fill=N, edge=P),
        "lantern":(9,14,sprite(LANTERN,{"K":K,"C":C,"P":P})),
        "koi":(18,9,sprite(KOI,{"K":K,"C":C,"P":P})),
        "waves":waves(),
        "bird":(18,4,sprite(BIRD,{"K":K})),
    }.items():
        _,W,H,body=emit(n,W,H,g)
        open(os.path.join(out,n+".svg"),"w").write(
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" shape-rendering="crispEdges">{body}</svg>')
