# SRT + voice -> src/captions.json, src/envelope.json  (ZIP-e age thekei toiri kora ache)
import re, json, subprocess, numpy as np
SR=16000
def pcm(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
voices=[pcm(f'public/voice/v{i}.mp3') for i in range(1,6)]
offs=np.cumsum([0]+[len(v)/SR for v in voices]); full=np.concatenate(voices)
hop=SR//30
rms=np.array([np.sqrt(np.mean(full[i:i+hop]**2)) for i in range(0,len(full)-hop,hop)])
env=np.clip(rms/np.percentile(rms,95),0,1)
json.dump([round(float(x),2) for x in env],open('src/envelope.json','w'),separators=(',',':'))
quiet=env<0.08
def snap(t):
    c=int(t*30); best=None
    for k in range(max(0,c-24),min(len(env),c+24)):
        if quiet[k] and (best is None or abs(k-c)<abs(best-c)): best=k
    return t if best is None else best/30
def sec(s):
    h,m,r=s.split(':'); x,ms=r.split(',')
    return int(h)*3600+int(m)*60+int(x)+int(ms)/1000
words=[]
for i in range(5):
    for b in re.split(r'\n\s*\n',open(f'scripts/v{i+1}.srt',encoding='utf-8-sig').read().strip()):
        L=b.strip().splitlines(); a,z=[sec(x.strip()) for x in L[1].split('-->')]
        txt=' '.join(L[2:]); txt=re.sub(r'(হুঁ[,।]?\s*)+','',txt); txt=txt.replace('হাহ, ','')
        txt=txt.translate(str.maketrans('0123456789','০১২৩৪৫৬৭৮৯')).replace('—','— ')
        w=txt.split(); tot=sum(len(x)+1 for x in w); t=a
        for x in w:
            d=(z-a)*(len(x)+1)/tot; words.append([x,t+offs[i],t+d+offs[i]]); t+=d
caps=[];cur=[]
for n,w in enumerate(words):
    cur.append(w)
    nxt=words[n+1] if n+1<len(words) else None
    s=' '.join(c[0] for c in cur)
    end=re.search(r'[।?!]["\']?$',w[0])
    if end or nxt is None or nxt[1]-w[2]>0.5 or (len(s)>34 and re.search(r'[,;—]$',w[0])) or len(s)>46:
        caps.append(cur);cur=[]
out=[{'s':round(float(c[0][1]),2),'e':round(float(c[-1][2]),2),'w':[[w[0],round(float(w[1]),2),round(float(w[2]),2)] for w in c]} for c in caps]
json.dump(out,open('src/captions.json','w'),ensure_ascii=False,separators=(',',':'))
print('offsets',offs.round(2),'caps',len(out))
for c in out: print(c['s'],c['e'],' '.join(w[0] for w in c['w']))
