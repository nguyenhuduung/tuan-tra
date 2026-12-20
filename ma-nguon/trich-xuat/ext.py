import pdfplumber,collections,sys,json
pdf=pdfplumber.open('/tmp/nd2/v.pdf')
def kind(c):
    col=c['non_stroking_color']
    if col is None: return ''
    col=tuple(round(x,2) for x in col) if isinstance(col,(tuple,list)) else (col,)
    if col==(1.0,0.0,0.0): return 'R'
    if col==(0.0,0.69,0.94) or col==(0.0,0.69,0.941): return 'B'
    if col==(0.0,0.69,0.31) or col==(0.0,0.69,0.314): return 'G'
    if col in ((0.0,),(0,),(0.0,0.0,0.0)): return ''
    return 'X'+str(col)
out=[]; strike_n=0
for pn,p in enumerate(pdf.pages):
    rs=[r for r in p.rects if r['height']<=3 and r['width']>=3]
    ch=[]
    for c in p.chars:
        if c['top']<45 or c['top']>790: continue
        h=c['bottom']-c['top']; st=False
        for r in rs:
            if r['x0']-1<=(c['x0']+c['x1'])/2<=r['x1']+1:
                rel=(r['top']-c['top'])/h
                if 0.3<rel<0.75: st=True;break
        if st: strike_n+=1; continue
        ch.append(c)
    ch.sort(key=lambda c:(round(c['top']/3),c['x0']))
    lines=[];cur=[];lt=None
    for c in sorted(ch,key=lambda c:(c['top'],c['x0'])):
        if lt is not None and abs(c['top']-lt)>4:
            lines.append(cur);cur=[]
        if not cur: lt=c['top']
        cur.append(c)
    if cur: lines.append(cur)
    for ln in lines:
        ln.sort(key=lambda c:c['x0']); s='';prev=None;px=None
        for c in ln:
            k=kind(c)
            if px is not None and c['x0']-px>1.5 and not s.endswith(' '): s+=' '
            if k!=prev:
                if prev: s+='⟧'
                if k: s+='⟦'+k[0]+':'
                prev=k
            s+=c['text']; px=c['x1']
        if prev: s+='⟧'
        out.append((pn+1,ln[0]['x0'],s))
print('struck chars',strike_n,file=sys.stderr)
json.dump(out,open('/tmp/dm/lines.json','w'),ensure_ascii=False)
open('/tmp/dm/lines.txt','w').write('\n'.join(f'{p}|{x:.0f}|{s}' for p,x,s in out))
