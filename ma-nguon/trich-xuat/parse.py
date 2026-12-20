import json,re,collections
L=json.load(open('/tmp/dm/lines.json'))
L=[(p,x,s) for p,x,s in L if p>=7]
def plain(s): return re.sub(r'⟦.:|⟧','',s)
minx=collections.defaultdict(lambda:999)
for p,x,s in L:
    if plain(s).strip(): minx[p]=min(minx[p],x)
RE_D=re.compile(r'^Điều (\d+)\. ')
RE_K=re.compile(r'^(\d+[a-z]?)\. ')
RE_P=re.compile(r'^([a-zđ])\) ')
blocks=[]  # (type,key,page,raw)
cur=None
for p,x,s in L:
    t=plain(s).strip()
    if not t or t=='Vandenx16' or re.fullmatch(r'\d{1,3}',t): continue
    first = x>=minx[p]+25
    typ=None
    m=RE_D.match(t)
    if m and not blocks_started_wrong if False else m and re.match(r'^Điều \d+\. [A-ZĐÁÀẢÃẠ]',t) and x<=minx[p]+40 and re.search(r'Xử phạt|Thẩm quyền|Phân định|Nguyên tắc|Thủ tục|Tạm giữ|Dữ liệu|Sửa đổi|Hiệu lực|Điều khoản|Trách nhiệm|Tước|Hình thức|Thời hiệu|Phạm vi|Đối tượng',t[:40]): typ='D';key=m.group(1)
    elif first and RE_K.match(t): typ='K';key=RE_K.match(t).group(1)
    elif first and RE_P.match(t): typ='P';key=RE_P.match(t).group(1)
    if typ:
        cur=[typ,key,p,[s]]; blocks.append(cur)
    elif cur: cur[3].append(s)
def raw(b): return ' '.join(x.strip() for x in b[3])
rows=[];dieu=None;khoan=None
D={}
cur_d=None
for typ,key,p,ls in blocks:
    pass
# group
arts=[]
for b in blocks:
    if b[0]=='D': arts.append({'n':int(b[1]),'title':[b],'ks':[],'p':b[2]}); 
    elif arts:
        a=arts[-1]
        if b[0]=='K': a['ks'].append({'k':b[1],'raw':raw(b),'ps':[],'p':b[2]})
        elif b[0]=='P' and a['ks']: a['ks'][-1]['ps'].append({'d':b[1],'raw':raw(b),'p':b[2]})
def split(raw):
    for _ in range(6): raw=re.sub(r'(⟦([A-Z])[^:]*:[^⟧]*)⟧\s*⟦\2[^:]*:',r'\1 ',raw)
    ann=re.findall(r'⟦[RB]:(.*?)⟧',raw)
    g=bool(re.search(r'⟦G:',raw))
    txt=re.sub(r'⟦[RB]:.*?⟧','',raw)
    txt=re.sub(r'⟦[GX][^:]*:|⟧','',txt)
    ann=[re.sub(r'\s+',' ',a).strip() for a in ann]
    return re.sub(r'\s+',' ',txt).strip(),ann,g
out=[];extras=[]
for a in arts:
    if not 6<=a['n']<=40: continue
    title=re.sub(r'\s+',' ',re.sub(r'⟦.[^:]*:|⟧','',' '.join(raw(b) for b in a['title']))).strip()
    title=re.sub(r'^Điều \d+\. ','',title); title=re.sub(r'\s*\d+\s*$','',title)
    for k in a['ks']:
        lead,lann,lg=split(k['raw'])
        lead=re.sub(r'^\d+[a-z]?\. ','',lead)
        mm=re.match(r'^(Phạt cảnh cáo|Phạt tiền[^.;:]*?đồng(?: đến [\d.]+ đồng)?)(?= đối với| thực hiện|,|:|\s|$)',lead)
        if not re.match(r'^Phạt',lead):
            extras.append((a['n'],k['k'],k,lead)); continue
        mp=re.match(r'^(Phạt cảnh cáo|Phạt [tl]iền từ [\d.]+ đồng đến [\d.]+ đồng|Phạt tiền [\d.]+ đồng|Phạt tiền từ [\d.]+ đồng đến [\d.]+ đồng/\S+)',lead)
        muc=mp.group(1) if mp else ''
        rest=lead[len(muc):].strip()
        if k['ps']:
            for pt in k['ps']:
                t,an,g=split(pt['raw']); t=re.sub(r'^[a-zđ]\) ','',t)
                if not t: continue
                out.append(dict(ma=f"{a['n']}.{k['k']}.{pt['d']}",nhom=f"Điều {a['n']}. {title}",doituong=rest,hanhvi=t,dieukhoan=f"điểm {pt['d']} khoản {k['k']} Điều {a['n']}",mucphat=muc,bosung=lann+an,g=g or lg,trang=pt['p']))
        else:
            out.append(dict(ma=f"{a['n']}.{k['k']}",nhom=f"Điều {a['n']}. {title}",doituong='',hanhvi=lead,dieukhoan=f"khoản {k['k']} Điều {a['n']}",mucphat=muc,bosung=lann,g=lg,trang=k['p']))
json.dump(dict(rows=out,extras=[(n,kk,l) for n,kk,_,l in extras]),open('/tmp/dm/parsed.json','w'),ensure_ascii=False,indent=0)
print(len(arts),len(out),len(extras))
print(collections.Counter(r['ma'].split('.')[0] for r in out))
