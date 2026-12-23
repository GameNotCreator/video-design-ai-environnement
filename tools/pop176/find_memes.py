import pyarrow.parquet as pq,re,sys,json
from concurrent.futures import ProcessPoolExecutor
S=sys.argv[1]
Q={'yawn':r'yawn|mouth (wide )?open.*(teeth|tongue)|tongue (out|sticking)','sloth':r'\bsloth\b|\bkoala\b|\bpanda\b','seal':r'(sea lion|\bseals?\b|walrus).*(sleep|lying|resting|close)','camel':r'\b(camel|llama|alpaca|donkey)\b.*(close|face|teeth|mouth|head|look)','dogs':r'\b(pug|chihuahua|dachshund|corgi|husky|bulldog)\b','cats':r'\b(cat|kitten)\b.*\b(laptop|book|keyboard|computer|yawn|star|look|screaming|sleep|upside|box|bed|sofa|table)','owl':r'\bowl\b.*(star|eyes|close|look)','ape':r'\b(chimpanzee|gorilla|orangutan|baboon)\b','bird':r'\b(pigeon|seagull|gull|goose|chicken|penguin|parrot|emu)\b.*(close|star|camera|look|beak)','rod':r'\b(hamster|guinea pig|capybara|marmot|prairie dog|groundhog|beaver|meerkat|otter)\b','goatf':r'\b(goat|sheep|cow)\b.*(close-up|star|camera|tongue|face)'}
bad=re.compile(r'illustrat|drawing|painting|sculpt|vector|engrav|print|poster|statue|cartoon|graphic|logo|\btoys?\b|watercolor|carv|stamp|sketch|ceramic|figurine|vintage|black and white|black-and-white|monochrome|woodcut|lithograph|netsuke|tapestry|coin|medal|taxiderm|skull|skeleton|dead|museum|embroider|porcelain|plush|book cover|card',re.I)
def job(i):
    t=pq.read_table(f'{S}/pd/m{i:03d}.parquet',columns=['caption','url','width','height','source','license']);H=[]
    for x,u,w,h,s,l in zip(*[t[c].to_pylist() for c in ('caption','url','width','height','source','license')]):
        if w<1000 or h<800 or bad.search(x):continue
        for k,r in Q.items():
            if re.search(r,x[:200],re.I):H.append((k,[u,w,h,x,s,l]));break
    return H
if __name__=='__main__':
    H={k:[] for k in Q}
    with ProcessPoolExecutor(2) as e:
        for R in e.map(job,range(10)):
            for k,v in R:H[k].append(v)
    print({k:len(v) for k,v in H.items()});json.dump(H,open(S+'/pd/hits2.json','w'))
