import json,re,collections
exec(open('/tmp/dm/parse.py').read().split("json.dump(")[0])
def refs(t):
    t=re.sub(r'Điều (?!này)\d+[^;,.]*','',t) if False else t
    res=set(); 
    for m in re.finditer(r'((?:điểm [a-zđ](?:, | và )?)+)\s*khoản (\d+[a-z]?)(?!\d)|khoản (\d+[a-z]?)(?:, khoản (\d+[a-z]?))*',t):
        if m.group(1):
            for l in re.findall(r'điểm ([a-zđ])',m.group(1)): res.add((m.group(2),l))
        else:
            res.add((m.group(3),None))
            if m.group(4): res.add((m.group(4),None))
    return res
NH={}
for r in out: NH[int(r['ma'].split('.')[0])]=r['nhom']
byart=collections.defaultdict(list)
for r in out: byart[int(r['ma'].split('.')[0])].append(r)
unref=[]
for n,kk,k,lead in extras:
    items=[]
    if k['ps']:
        for pt in k['ps']:
            t=re.sub(r'^[a-zđ]\) ','',split(pt['raw'])[0]); items.append((t,pt))
    else: items=[(lead,None)]
    for t,pt in items:
        rf=refs(t) | (refs(lead) if pt is None else set())
        hit=0
        for r in byart[n]:
            ma=r['ma'].split('.'); kh=ma[1]; di=ma[2] if len(ma)>2 else None
            if (kh,None) in rf or (kh,di) in rf and di:
                lab=f"{'điểm '+pt['d']+' ' if pt else ''}khoản {kk} Điều {n}: "
                txt=(lead[:0]+t); r['bosung'].append(lab+txt); hit+=1
        if not hit:
            unref.append((n,kk,t[:80]))
            if not re.match(r'^Ngoài',lead):
                mu=re.split(r' đối với',lead)[0] if re.match(r'^(Tịch thu|Tước|Đình chỉ|Buộc)',lead) else ''
                if not mu and pt is None: continue
                src=pt['p'] if pt else k['p']
                out.append(dict(ma=f"{n}.{kk}"+(f".{pt['d']}" if pt else ''),nhom=out[-1]['nhom'] if False else NH[n],doituong=re.sub(r'^.*? đối với ','',lead) if pt else '',hanhvi=t if pt else lead,dieukhoan=(f"điểm {pt['d']} " if pt else '')+f"khoản {kk} Điều {n}",mucphat=mu,bosung=[],g=False,trang=src))
final=[];seen=collections.Counter()
for r in out:
    seen[r['ma']]+=1
    ma=r['ma'] if seen[r['ma']]==1 else r['ma']+f"-{seen[r['ma']]}"
    ng='Nghị định 168/2024/NĐ-CP'+(', sửa đổi, bổ sung bởi Nghị định 238/2026/NĐ-CP' if r['g'] else '')
    muc=r['mucphat']
    muc=re.sub(r'^Phạt liền','Phạt tiền',muc)
    bs=[re.sub(r'\s+',' ',b).strip() for b in r['bosung']]
    final.append(dict(ma=ma,nhom=r['nhom'],doituong=re.sub(r'^đối với ','',r['doituong']).rstrip(':') ,hanhvi=r['hanhvi'],dieukhoan=r['dieukhoan']+' '+('Nghị định 168/2024/NĐ-CP'+(' (được sửa đổi, bổ sung bởi Nghị định 238/2026/NĐ-CP)' if r['g'] else '')),mucphat=muc,bosung=bs,nguon=f"Bản tổng hợp Nghị định 168/2024/NĐ-CP và Nghị định 238/2026/NĐ-CP do đơn vị cung cấp, trang PDF {r['trang']}"))
json.dump(final,open('/tmp/dm/hanh_vi.json','w'),ensure_ascii=False,indent=1)
print(len(final),'unref',len(unref)); print(unref[:15])
print(sum(1 for f in final if f['bosung']))
