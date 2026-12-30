import {readFileSync, writeFileSync} from 'node:fs'
const engine='https://naive.ai/en/research/#case-naivert', bench='https://ultrafast-bench.github.io/', embodied='https://ultrafast-embodied.github.io/'
const paper=id=>'https://arxiv.org/abs/'+id, project=id=>'https://a-suozhang.xyz/'+id+'.github.io/', code=id=>'https://github.com/'+id
// [name, year, venue (en|zh), selected, summary en, summary zh, links]
const works=[
 ['UltraFast-Embodied','2026','Embodied inference|具身推理引擎',true,
  'An autonomous low-latency inference engine builder for embodied models (VLA/WAM/RUA): 8-hour standalone agent optimization delivers 2–3× end-to-end speedup on VLA over SOTA open-source baselines and 2×+ on emerging RUA systems.',
  '面向具身智能（VLA/WAM/RUA）的低延迟推理引擎构建器：Agent 独立运行优化 8 小时，在 VLA 上较当前开源最优方案实现 2–3× 端到端加速，在最新 RUA 系统上实现 2×+ 端到端加速。',
  {Project:embodied,Code:code('ultrafast-embodied/ultrafast-embodied')}],
 ['Ultrafast-Bench','2026','Benchmark|评测基准',true,
  'An Agent RSI for Infra benchmark evaluating mainstream models on building low-latency DeepSeek-V4.1-Flash inference engines within 8 hours, with a stable Harbor environment and acceleration skills.',
  '面向 Agent RSI for Infra 的能力评测基准，提供稳定的 Harbor 求解环境与系列加速 Skills，评测主流模型 8 小时内构建 DeepSeek-V4.1-Flash 低延迟推理引擎的速度。',
  {Project:bench+'index.html',Blog:bench+'details.html',Code:code('ultrafast-bench/ultrafast-bench')}],
 ['NaiveRT','2026','Inference engine|推理引擎',true,
  'The earliest open-source Ultrafast low-latency inference engine (Oct 2026): a MegaKernel runtime for single-stream decoding powering Naive-N0.5-Flash in production.',
  '最早开源的 Ultrafast 低延迟推理引擎（2026.10）：面向极速单流解码设计的 Megakernel 运行时，支撑 Naive-N0.5-Flash 上线服务。',
  {Report:engine,Code:code('NaiveAI-Labs/NaiveRT')}],
 ['StreamingVLA','2026','arXiv',true,
  'A vision-language-action model that keeps observing while it acts, using action flow matching and adaptive early observation.',
  '基于动作流匹配与自适应提前观测的流式视觉-语言-动作模型，使机器人在执行动作的同时持续接收新观测。',
  {Paper:paper('2603.28565'),Project:'https://ghahahahag.github.io/StreamingVLA_Website/',Code:code('gen-robot/StreamingVLA')}],
 ['db-SP','2026','MLSys',false,
  'Dual-balanced sequence parallelism for sparse attention in visual generation.',
  '面向视觉生成稀疏注意力的双重均衡序列并行。',
  {Paper:paper('2511.23113')}],
 ['PAROAttention','2025','NeurIPS',true,
  'Reorders tokens so that attention becomes both sparse and low-precision in image and video generation.',
  '通过令牌重排，使图像与视频生成中的注意力同时适合稀疏化与低比特量化。',
  {Paper:paper('2506.16054'),Project:project('paroattn')}],
 ['PARO','2025','DAC',false,
  'Hardware–software co-design for reorder-based attention quantization in video generation.',
  '面向视频生成中基于重排的注意力量化的软硬件协同设计。',
  {Paper:'https://doi.org/10.1109/DAC63849.2025.11133383'}],
 ['ViDiT-Q','2025','ICLR',true,
  'Accurate low-bit quantization of diffusion transformers for image and video generation.',
  '面向图像与视频生成的 Diffusion Transformer 高精度低比特量化。',
  {Paper:paper('2406.02540'),Project:project('viditq'),Code:code('thu-nics/ViDiT-Q')}],
 ['MixDQ','2024','ECCV',false,
  'Metric-decoupled mixed-precision quantization for few-step text-to-image diffusion.',
  '面向少步文生图扩散模型的指标解耦混合精度量化。',
  {Paper:paper('2405.17873'),Project:project('mixdq'),Code:code('A-suozhang/MixDQ')}],
 ['FlashEval','2024','CVPR',false,
  'Selecting compact prompt subsets for fast and faithful evaluation of text-to-image models.',
  '挑选精简的提示词子集，快速且准确地评测文生图模型。',
  {Paper:paper('2403.16379'),Project:project('flasheval'),Code:code('thu-nics/FlashEval')}],
 ['DyPIM','2024','DATE',false,
  'A processing-in-memory accelerator that supports dynamic inference.',
  '支持动态推理的存内计算加速器。',
  {Paper:'https://doi.org/10.23919/DATE58400.2024.10546612'}],
 ['Ada3D','2023','ICCV',false,
  'Adaptive inference for 3D object detection that skips spatially redundant features.',
  '跳过空间冗余特征的三维目标检测自适应推理。',
  {Paper:paper('2307.08209'),Project:project('ada3d'),Code:code('A-suozhang/Ada3D')}],
 ['CodedVTR','2022','CVPR',false,
  'A sparse voxel transformer guided by a codebook of geometric patterns.',
  '以几何模式码本为引导的稀疏体素 Transformer。',
  {Paper:paper('2203.09887'),Project:project('codedvtr'),Code:code('A-suozhang/CodedVTR')}],
 ['DSA','2020','ECCV',false,
  'Differentiable allocation of per-layer sparsity under a fixed compute budget.',
  '在给定计算预算下以可微方式分配各层稀疏度。',
  {Paper:paper('2004.02164')}]
]
const zhLink={Project:'项目主页',Blog:'博客',Code:'代码',Report:'技术报告',Paper:'论文'}
const photos=[[6,'CVPR 2024'],[4,'ITIV Lab, Karlsruhe'],[9,'Conference talk'],[1,'Guitar practice'],[3,'Ada3D at ICCV 2023'],[10,'Poster session'],[8,'City views'],[7,'CVPR 2024'],[11,'ECCV 2024'],[12,'ECCV 2024'],[2,'ICCV 2023'],[5,'Expo 2023'],[13,'Conference poster session']]
const papers=JSON.parse(readFileSync('papers.json','utf8'))
// inline org logos for highlights
const naiveSvg='<svg class="org" viewBox="-3.6 -2.1 56 56" aria-hidden="true"><path fill="currentColor" d="M6.36125 1.87708C10.193 -0.56371 15.5202 -0.182251 26.1745 0.580751C35.5317 1.25087 40.2103 1.58596 43.4813 4.09612C44.6946 5.02727 45.744 6.15446 46.5861 7.43124C48.8562 10.8732 48.8563 15.5638 48.8563 24.9449V45.106C48.8563 46.3387 48.8562 46.9551 48.4955 47.3819C48.1348 47.8086 47.527 47.9113 46.3115 48.1167L45.7803 48.2063C44.621 48.3529 44.2866 47.6608 44.2763 47.1395V17.3578C44.2763 15.0982 44.2762 13.9684 44.0535 13.0358C43.3406 10.0511 41.0102 7.72073 38.0255 7.00783C37.0929 6.78507 35.9631 6.78513 33.7036 6.78513C31.2321 6.78513 29.9965 6.78513 28.9764 7.02876C25.7119 7.80845 23.1631 10.3573 22.3834 13.6218C22.1397 14.6419 22.1397 15.8775 22.1397 18.3489V50.6888L22.136 50.6765C22.136 51.2117 21.7905 51.9487 20.5492 51.7578C20.5048 51.751 20.4627 51.7455 20.4229 51.741L2.5798 48.9209C1.34996 48.7266 0.735007 48.6294 0.369067 48.2011C0.00312701 47.7727 0.003125 47.1502 0.003125 45.9051V24.9449C0.003125 14.2633 0.00317265 8.92251 2.71144 5.27487C3.71062 3.92913 4.9476 2.77758 6.36125 1.87708Z"/></svg>'
const orgLogo={
 naive:naiveSvg,
 bytedance:'<img class="org" src="assets/org/bytedance.png" width="15" height="15" alt="">',
 jiqizhixin:'<img class="org" src="assets/org/jiqizhixin.png" width="15" height="15" alt="">'
}
const fmtFact=t=>bp(t)
 .replace(/\{(\w+)\}(\[[^\]]+\]\([^)]+\)|[^\s，、,;)]+)/g,(_,k,label)=>`<span class="org-ref">${orgLogo[k]||''}${label}</span>`)
 .replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2">$1</a>')
 .replace(/\*\*([^*]+)\*\*/g,'<strong class="hi">$1</strong>')
 .replace(/`([^`]+)`/g,'<span class="stat">$1</span>')
// key facts shown in accent under the summary (en|zh)
const facts={
 'NaiveRT':[
  '`2,122 tokens/s` batch-1 decoding on 8 Blackwell GPUs; **earliest open-source Ultrafast engine** (Oct 2026)|8 张 Blackwell GPU 单流解码突破 `2,000+ tok/s`（峰值 `2,122 tok/s`），2026.10 **最早开源的 Ultrafast 推理引擎**',
  'Deployed in production at {naive}Naive.AI as a signature feature of [Naive-N0.5-Flash](https://naive.ai/en/research/#case-naivert)|在 {naive}Naive.AI 落地转化并上线服务，成为 [Naive-N0.5-Flash 发布](https://naive.ai/research/#case-naivert)的**核心亮点**'
 ],
 'Ultrafast-Bench':[
  '`24h` autonomous runs surpass `54-day` expert open-source solutions, producing engines at the **serving level of closed-source neoclouds (Fireworks, Together.ai)**|`24 小时` 全自动优化超越人类专家 `54 天` 开源方案，产物达到 **Fireworks、Together.ai 等北美 Neocloud 闭源服务水平**',
  'Covered by **SemiAnalysis**; [welcome to contact](mailto:suozhang1998@gmail.com) for joining the leaderboard or relevant discussion|获海外媒体 **SemiAnalysis** 报道，[欢迎联系](mailto:suozhang1998@gmail.com)交流讨论或提交方案加入榜单'
 ],
 'UltraFast-Embodied':[
  '`8h` standalone agent optimization: `2–3×` end-to-end speedup on **VLA** vs. SOTA open-source baselines|Agent 独立优化 `8 小时`：**VLA** 较当前开源最优方案实现 `2–3×` 端到端加速',
  '`2×+` end-to-end speedup on emerging **RUA** systems (up to `2.7×` vs. vLLM)|最新 **RUA** 方案系统实现 `2×+` 端到端加速（对比 vLLM 最高 `2.7×`）'
 ],
 'PAROAttention':['Validated internally at {bytedance}[ByteDance Seed](https://team.doubao.com/zh/topseed)|在 {bytedance}[字节跳动 Seed](https://team.doubao.com/zh/topseed) 内部适配验证','Covered by {jiqizhixin}[机器之心](https://mp.weixin.qq.com/s/2ZWAdLD-_XdOz3kL3GRNjw) and [绿洲资本](https://mp.weixin.qq.com/s/Z_hrCTpyHCTSgME5UNQleg)|{jiqizhixin}[机器之心](https://mp.weixin.qq.com/s/2ZWAdLD-_XdOz3kL3GRNjw)、[绿洲资本](https://mp.weixin.qq.com/s/Z_hrCTpyHCTSgME5UNQleg)报道'],
 'StreamingVLA':['Covered by {jiqizhixin}[机器之心](https://mp.weixin.qq.com/s/iOaGIpFHn9I8TI3Pxg5xfQ)|{jiqizhixin}[机器之心](https://mp.weixin.qq.com/s/iOaGIpFHn9I8TI3Pxg5xfQ)报道']
}
// research clusters: [id, title en|zh, years, description en|zh, key works, other works]
const clusters=[
 ['infer','RSI for Infra & Ultrafast Inference|RSI for Infra 与 Ultrafast 低延迟推理','2026–',
  'Single-stream decoding leaves GPUs waiting on launches and memory. Our Ultrafast series fuses models into persistent MegaKernels and uses coding agents (RSI for Infra) for LLM and embodied inference.|极速单流解码时，GPU 大部分时间耗在 kernel 启动与访存。我们的 Ultrafast 系列通过常驻 Megakernel 与 Agent RSI for Infra 自主优化，构建面向大模型与具身智能的超低延迟推理引擎。',
  ['NaiveRT','Ultrafast-Bench','UltraFast-Embodied'],[]],
 ['visualgen','EfficientML Co-design for VisualGen|面向视觉生成的高效算法–系统协同设计','2023–',
  'Video generation spends most of its time in attention over long token sequences. Reordering tokens makes attention both sparse and low-bit; we carry it from the algorithm to kernels, multi-GPU parallelism and hardware, and on to streaming robot policies.|视频生成的大部分时间花在长序列注意力上。令牌重排让注意力既稀疏又低比特；我们把它从算法一路做到算子、多卡并行与硬件，并延伸到流式机器人策略。',
  ['PAROAttention','ViDiT-Q','StreamingVLA'],['MixDQ','PARO','db-SP','FlashEval']],
 ['perception','Efficient perception & sparse networks|高效感知与稀疏网络','2020–2023',
  'Point clouds are mostly empty space. Earlier work learned what to skip: adaptive 3D detection, codebook-guided sparse voxels, learned sparsity budgets, and processing-in-memory hardware.|点云大多是空的。早期工作学习「跳过什么」：自适应三维检测、码本引导的稀疏体素、可学习的稀疏度分配，以及存内计算硬件。',
  [],['Ada3D','CodedVTR','DyPIM','DSA']]
]
const bi=(en,zh)=>en===zh?en:`<span class="en">${en}</span><span class="zh">${zh}</span>`
const bp=t=>{const [e,z=e]=t.split('|');return bi(e,z)}
const slug=n=>'w-'+n.toLowerCase().replace(/[^a-z0-9]+/g,'-')
// per-work icon: the project's own favicon/logo (assets/works/<slug>.png); PARO shares PAROAttention's; no page -> monogram
const iconFile={'UltraFast-Embodied':'ultrafast-embodied.svg','Ultrafast-Bench':'ultrafast-bench.png','NaiveRT':'naivert.png','StreamingVLA':'streamingvla.svg','PAROAttention':'paro.png','PARO':'paro.png','ViDiT-Q':'vidit-q.png','MixDQ':'mixdq.png','FlashEval':'flasheval.png','Ada3D':'ada3d.svg','CodedVTR':'codedvtr.svg','db-SP':'db-sp.svg','DyPIM':'dypim.svg','DSA':'dsa.svg'}
const mono={'db-SP':'SP','DyPIM':'PIM','DSA':'DSA'}
const icon=n=>iconFile[n]?`<span class="wi"><img src="assets/works/${iconFile[n]}" width="36" height="36" alt="" loading="lazy"></span>`:`<span class="wi mono" aria-hidden="true">${mono[n]||n.slice(0,2)}</span>`
const W=Object.fromEntries(works.map(w=>[w[0],w]))
const venueTag=([,year,venue])=>{const [v,vz=v]=venue.split('|'),conf=v===vz;return `<span class="venue${conf?' conf':''}">${bi(v,vz)}${conf?' '+year:' · '+year}</span>`}
const primary=n=>Object.values(W[n][6])[0]
const clusterHtml=clusters.map(([id,title,yrs,desc,key,other])=>{
 const keys=key.map(n=>{const w=W[n],f=(facts[n]||[]).map(t=>`<span>${fmtFact(t)}</span>`).join('')
  return `<li><h4>${icon(n)}<a href="${primary(n)}">${n}</a>${venueTag(w)}</h4>${f?`<p class="facts-line">${f}</p>`:''}</li>`}).join('')
 const also=other.map(n=>`<span class="it">${icon(n)}<a href="${primary(n)}">${n}</a> <span class="v">${W[n][2].split('|')[0]} ’${W[n][1].slice(2)}</span></span>`).join(' <i>·</i> ')
 return `<article class="cluster" id="c-${id}"><div class="frame reg">${readFileSync('illus/out/'+id+'.svg','utf8')}</div><div class="ctext"><h3>${bp(title.replace('&','&amp;'))}<span class="yrs">${yrs}</span></h3>
<p class="cdesc">${bp(desc)}</p>${keys?`<ul class="key">${keys}</ul>`:''}${also?`<p class="also"><span class="lbl">${key.length?bi('Also','其他'):bi('Works','代表工作')}</span>${also}</p>`:''}</div></article>`
}).join('\n')
// full publication list, grouped by year
const years=[...new Set(works.map(w=>w[1]))]
const pubs=years.map(y=>`<h4 class="grp">${y}</h4>`+works.filter(w=>w[1]===y).map(([name,year,venue,,en,zh,links])=>{
 const c=papers[name]
 const body=c?`<p class="cite"><span class="ptitle">${c.title}</span><span class="authors">${c.authors.replace('Tianchen Zhao','<b>Tianchen Zhao</b>')}</span></p>`:`<p class="desc">${bi(en,zh)}</p>`
 const res=Object.entries(links).map(([k,u])=>`<a href="${u}">${bi(k,zhLink[k])}</a>`).join('')
 return `<article id="${slug(name)}"><h3>${icon(name)}<a href="${primary(name)}">${name}</a>${venueTag([,year,venue])}</h3>${body}<p class="res">${res}</p></article>`
}).join('')).join('\n')
const gallery=photos.map(([id,alt],i)=>`<button data-photo="${i+1}"${i>=8?' class="extra"':''}><img loading="lazy" src="assets/photos/${id}.webp" alt="${alt}"></button>`).join('\n')
const html=readFileSync('home.html','utf8')
 .replace('<!--CLUSTERS-->',clusterHtml).replace('<!--PUBS-->',pubs).replace('<!--GALLERY-->',gallery)
 .replaceAll('<a href="https:','<a target="_blank" rel="noopener" href="https:')
writeFileSync('preview/index.html',html)
writeFileSync('preview/beyond.html',readFileSync('beyond.html','utf8').replaceAll('<a href="https:','<a target="_blank" rel="noopener" href="https:'))
console.log('built preview/index.html:',works.length,'works,',photos.length,'photos')
