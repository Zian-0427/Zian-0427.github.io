---
layout: folio
permalink: /
excerpt: Zian Li, Ph.D. student at Peking University. Research on video generation, geometric representations, and generative models for molecules.
redirect_from:
  - /about/
  - /about.html
papers:
  - title: "DUET: A Diversity-Quality Duet of Distillation Experts for Two-Step Video Generation"
    venue: "preprint"
    authors: "<strong>Zian Li</strong>, Litong Gong, Borui Liao, Pengfei Liu, Xinyu Wang, Xinyuan Wei, Yifan Gao, Tiezheng Ge, Muhan Zhang"
    url: "https://arxiv.org/abs/2608.09637"
    art: "duet"
    size: [1680, 567]
    image: duet.png
    figure: "1"
    description: "DUET generates video in **two steps**. One expert lays out the scene and another refines the details."
    alt: "Five seeds for the same corgi prompt, with DMD, sCM and DUET outputs in successive rows."
    source: "https://arxiv.org/pdf/2608.09637#page=1"
    samples: true
    angle: 0
  - title: "CanvasMAR: Improving Masked Autoregressive Video Generation With Canvas"
    venue: "NeurIPS 2026"
    authors: "<strong>Zian Li</strong>, Muhan Zhang"
    url: "https://arxiv.org/abs/2510.13669"
    art: "canvas"
    size: [1368, 1024]
    image: canvas.png
    figure: "4(a)"
    description: "CanvasMAR sketches the next frame as a blurry canvas, then uses it to guide the details."
    alt: "Each sequence compares three ways to predict motion. The middle row uses a canvas, and the bottom row uses pixel guidance."
    source: "https://arxiv.org/pdf/2510.13669#page=11"
    angle: 0
  - title: "Toward Better Geometric Representations for Molecule Generative Models"
    venue: "NeurIPS 2026"
    authors: "Shaoheng Yan<sup>&#42;</sup>, <strong>Zian Li</strong><sup>&#42;&#8224;</sup>, Cai Zhou, Qiaojing Huang, Kai Liu, Muhan Zhang"
    url: "https://arxiv.org/abs/2605.07693"
    art: "geo"
    size: [1616, 704]
    image: geo.png
    figure: "2"
    description: "LENSEs combines features from several layers of a pretrained encoder to guide 3D molecule generation."
    alt: "The encoder on the left combines features across layers. The two losses below guide the generator on the right."
    source: "https://arxiv.org/pdf/2605.07693#page=5"
    angle: -8
  - title: "FlashMol: High-Quality Molecule Generation in as Few as Four Steps"
    venue: "NeurIPS 2026"
    authors: "Xinyuan Wei<sup>&#42;</sup>, <strong>Zian Li</strong><sup>&#42;&#8224;</sup>, Shaoheng Yan, Cai Zhou, Muhan Zhang"
    url: "https://arxiv.org/abs/2605.07020"
    code: "https://github.com/MuLabPKU/FlashMol"
    art: "flash"
    size: [1284, 728]
    image: flash.png
    figure: "1"
    description: "FlashMol generates stable molecules in as few as **four steps** on QM9."
    alt: "Higher points mean more stable molecules. The purple points show FlashMol at four, five and eight model evaluations."
    source: "https://arxiv.org/pdf/2605.07020#page=2"
    angle: 0
  - title: "In-Parameter Learning: Why Lifelong AI Systems Need More Than Longer Context"
    venue: "preprint"
    authors: "Yiding Wang<sup>&#42;</sup>, Haotong Yang<sup>&#42;</sup>, Pingzhi Tang<sup>&#42;</sup>, ..., <strong>Zian Li</strong>, ..., Xing Sun, Muhan Zhang"
    url: "https://github.com/MuLabPKU/In-Parameter-Learning/blob/main/Beyond_longer_context.pdf"
    code: "https://github.com/MuLabPKU/In-Parameter-Learning"
    art: "memory"
    size: [734, 406]
    figure: 2
    description: "We argue that lifelong AI needs to turn experience into lasting changes to its parameters."
    alt: "Two rows contrast how in-context and in-parameter learning accumulate experience and transfer it to new tasks."
    source: "https://raw.githubusercontent.com/MuLabPKU/In-Parameter-Learning/main/Beyond_longer_context.pdf#page=3"
    angle: 0
  - title: "SubjectAnchor: Subject-Aware Memory-to-Video for Multi-Shot Storytelling"
    venue: "ACMMM 2026"
    authors: "Xinyu Wang, Huafeng Shi, <strong>Zian Li</strong>, Yan Zhou, Xiaoqiang Liu, Yue Ma, Pengfei Wan"
    url: "https://arxiv.org/pdf/2609.34502"
    art: "subject"
    size: [564, 358]
    figure: 1
    description: "SubjectAnchor uses visual memories from earlier shots to keep characters recognizable as the camera changes."
    alt: "Each row shows a new shot. Follow the colored boxes to see where each character reappears."
    source: "https://arxiv.org/pdf/2609.34502#page=2"
    angle: 0
  - title: "Rethinking Diffusion Models with Symmetries through Canonicalization with Applications to Molecular Graph Generation"
    venue: "preprint"
    authors: "Cai Zhou<sup>&#42;</sup>, Zijie Chen<sup>&#42;</sup>, <strong>Zian Li</strong>, Jike Wang, Kaiyi Jiang, Pan Li, Rose Yu, Muhan Zhang, Stephen Bates, Tommi Jaakkola"
    url: "https://arxiv.org/abs/2602.15022"
    art: "symmetry"
    size: [494, 184]
    figure: 2
    description: "We train on molecules in a standard pose and atom order, then randomize both after generation."
    alt: "The poses on the left represent the same molecule. The arrows on the right trace training and sampling in a shared frame."
    source: "https://arxiv.org/pdf/2602.15022#page=5"
    angle: 0
  - title: "GeoRecon: Graph-Level Representation Learning for 3D Molecules via Reconstruction-Based Pretraining"
    venue: "ICML 2026 GenBio Workshop"
    note: "Spotlight"
    authors: "Shaoheng Yan, <strong>Zian Li</strong><sup>&#8224;</sup>, Muhan Zhang"
    url: "https://arxiv.org/abs/2506.13174"
    award:
      title: "Best Paper"
      event: "Peking University AI TechDay 2026"
      url: "https://www.ai.pku.edu.cn/info/1086/4190.htm"
    art: "recon"
    size: [460, 600]
    figure: 1
    description: "GeoRecon learns a representation of the whole molecule by reconstructing its 3D geometry from noisy coordinates."
    alt: "The left branch predicts noise for individual atoms. The right branch uses the pooled representation to reconstruct the molecule."
    source: "https://arxiv.org/pdf/2506.13174#page=4"
    angle: 8
  - title: "Geometric Representation Condition Improves Equivariant Molecule Generation"
    venue: "ICML 2025"
    note: "Spotlight"
    authors: "<strong>Zian Li</strong><sup>&#42;</sup>, Cai Zhou<sup>&#42;</sup>, Xiyuan Wang, Xingang Peng, Muhan Zhang"
    url: "https://arxiv.org/abs/2410.03655"
    code: "https://github.com/GraphPKU/GeoRCG"
    award:
      title: "Outstanding Paper (Top 10)"
      event: "Peking University AI TechDay 2025"
      url: "https://www.ai.pku.edu.cn/info/1086/3400.htm"
    art: "rcg"
    size: [1968, 428]
    image: rcg.png
    figure: "1"
    description: "GeoRCG first samples a geometric representation, then uses it as a blueprint for a 3D molecule."
    alt: "The two generators train in parallel on the left. During sampling on the right, the representation generator runs first."
    source: "https://arxiv.org/pdf/2410.03655#page=2"
    angle: 28
  - title: "On the Completeness of Invariant Geometric Deep Learning Models"
    venue: "ICLR 2025"
    authors: "<strong>Zian Li</strong>, Xiyuan Wang, Shijia Kang, Muhan Zhang"
    url: "https://arxiv.org/abs/2402.04836"
    code: "https://github.com/GraphPKU/GeoNGNN"
    art: "completeness"
    size: [1600, 312]
    image: completeness.png
    figure: "1"
    description: "We show which symmetries can fool distance-based networks and how GeoNGNN distinguishes the resulting shapes."
    alt: "The blue dot marks the center of the point cloud. The nested regions show where different symmetry conditions overlap."
    source: "https://arxiv.org/pdf/2402.04836#page=5"
    angle: 0
  - title: "Is Distance Matrix Enough for Geometric Deep Learning?"
    venue: "NeurIPS 2023"
    authors: "<strong>Zian Li</strong>, Xiyuan Wang, Yinan Huang, Muhan Zhang"
    url: "https://arxiv.org/pdf/2302.05743"
    code: "https://github.com/GraphPKU/DisGNN"
    art: "distance"
    size: [1022, 546]
    image: distance.png
    figure: "1"
    description: "These two shapes are different, yet a standard distance-based network sees them as identical."
    alt: "The red vertices form different patterns, but the network collects the same sets of distances in both graphs."
    source: "https://arxiv.org/pdf/2302.05743#page=4"
    angle: -30
---
{::nomarkdown}
<section class="intro" id="about-me">
  <div id="-biography">
    <h1>Zian Li <span lang="zh-Hans">李自安</span></h1>
    <p>I’m a fourth-year Ph.D. student at Peking University’s <a href="https://www.ai.pku.edu.cn">Institute for Artificial Intelligence</a>, advised by <a href="https://muhanzhang.github.io">Prof.&nbsp;Muhan Zhang</a>.</p>
    <p>I work on <strong>video generation</strong>. I’m currently a <strong class="current-role">T-Star Intern</strong> on the <a href="https://www.happywan.com/">HappyWan</a> team at Alibaba. Previously, I worked on autoregressive video generation and world models at <a href="https://klingai.com/global/">Kling</a>.</p>
    <div class="contact" aria-label="Contact">
      <a href="mailto:{{ site.author.email }}"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="1.5" y="4" width="17" height="12" rx="2"/><path d="m2 5 8 6 8-6"/></svg>Email</a>
      <a href="{{ site.author.googlescholar | escape }}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m1 7 9-4 9 4-9 4zM5 9v5q5 4 10 0V9M18 8v6"/></svg>Google Scholar</a>
      <a href="https://github.com/{{ site.author.github }}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.2 18.5v-2c-4.3 1.1-3.9-2.2-5.3-2.6M13 18.5v-3q0-1.7-.8-2.2c3.3-.3 5.9-1.7 5.9-5.6q0-2.1-1.5-3.6.4-1.2 0-3-1.6 0-3.4 1.3a13 13 0 0 0-6.4 0Q5 1.1 3.4 1.1q-.4 1.8 0 3Q1.9 5.6 1.9 7.7q0 5 6.1 5.6-.8.5-.8 2.2v1"/></svg>GitHub</a>
      <span class="wc"><button id="wechat" hidden aria-expanded="false" aria-controls="wechat-id"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.3 13.4 3 15l.7-3C-2 7.3 4 1 9.8 2.5q3.8.8 4.6 4M14 8a5 4.3 0 1 0 .9 8.5l2.8 1-.5-2A5 4.3 0 0 0 14 8Z"/></svg>WeChat</button>
      <span id="wechat-id" hidden>{{ site.author.wechat }}</span></span>
    </div>
  </div>
  <figure>
    <img src="{{ site.author.avatar | relative_url }}" width="1206" height="896" alt="Zian Li by the lake at sunset" fetchpriority="high">
    <figcaption>{{ site.author.bio | escape }}</figcaption>
  </figure>
</section>

<section id="-publications">
  <h2>Publications</h2>
  <div class="legend"><span><b>*</b> Equal contribution</span><span><b>†</b> Project lead</span></div>
  {% for paper in page.papers %}
  <article class="paper" id="paper-{{ paper.art }}">
    {% if paper.figure %}
    {% assign full_image = paper.art | append: ".jpg" %}
    {% assign thumbnail = paper.art | append: "-preview.jpg" %}
    <a class="plate plate-{{ paper.art }}" data-art="{{ paper.art }}" href="/images/research/{{ paper.image | default: full_image }}"
       data-figure="{{ paper.figure }}"
       data-source="{{ paper.source }}" aria-label="View figure {{ paper.figure }} for {{ paper.title | escape }}">
      <span class="paper-image"><img src="/images/research/{{ paper.image | default: thumbnail }}" alt="{{ paper.alt | escape }}"
           {% if paper.size %}width="{{ paper.size[0] }}" height="{{ paper.size[1] }}"{% endif %}
           {% if forloop.index > 2 %}loading="lazy"{% endif %} decoding="async"></span>
      {% if paper.samples %}<span class="sequence" aria-hidden="true">5 samples</span>{% endif %}
      <span class="enlarge" aria-hidden="true">⤢</span>
    </a>
    {% else %}
    {% include research-art.html art=paper.art angle=paper.angle %}
    {% endif %}
    <div>
      <div class="venue">{{ paper.venue }}{% if paper.note %} <em>· &nbsp;{{ paper.note }}</em>{% endif %}</div>
      <h3><a href="{{ paper.url }}">{{ paper.title | escape }}</a></h3>
      <div class="authors">{{ paper.authors }}</div>
      {% if paper.award %}
      <small class="paper-award"><strong>{{ paper.award.title | escape }}</strong> · <a href="{{ paper.award.url | escape }}">{{ paper.award.event | escape }}</a></small>
      {% endif %}
      {% if paper.description %}<div class="takeaway">{{ paper.description | escape | markdownify | strip }}</div>{% endif %}
    </div>
    <div class="links">
      <a href="{{ paper.url }}" aria-label="Paper — {{ paper.title | escape }}">Paper <span aria-hidden="true">↗</span></a>
      {% if paper.code %}<a href="{{ paper.code }}" aria-label="Code — {{ paper.title | escape }}">Code <span aria-hidden="true">↗</span></a>{% endif %}
    </div>
  </article>
  {% endfor %}
</section>

<section class="block" id="-research-interests">
  <h2>Research interests</h2>
  <p>I study scalable generative models for video, images, and molecules. My interests range from the expressive power of learned representations to the design, acceleration, and deployment of generative models. My current focus is video generation.</p>
  <div class="topics">
    <div class="topic">
      <h3><svg viewBox="0 0 30 26" aria-hidden="true"><rect x="2" y="8" width="20" height="15" rx="2.5"/><path d="M6 5h17a2 2 0 0 1 2 2v12M10 2h16a2 2 0 0 1 2 2v11"/><path class="accent" d="m10 12 6 3.5-6 3.5z"/></svg>Video generation</h3>
      <p>Model architectures, pretraining paradigms, few-step distillation, refiners, and generation-friendly VAEs.</p>
    </div>
    <div class="topic">
      <h3><svg viewBox="0 0 30 26" aria-hidden="true"><path d="m6 9 8-4 9 5-2 10-9 2-6-7zM6 9l15 11M14 5l-2 17"/><circle cx="6" cy="9" r="3"/><circle cx="21" cy="20" r="3"/><circle cx="23" cy="10" r="3.5" class="accent"/></svg>AI for science</h3>
      <p>Geometric representations, molecular pretraining, few-step molecule generation, and AI for biology.</p>
    </div>
  </div>
  <p class="invitation">If you’re interested in these areas, feel free to <a href="mailto:{{ site.author.email }}">reach out</a>!</p>
</section>

<section class="block" id="experience">
  <h2>Experience</h2>
  <h3 class="label" id="-internships">Internships</h3>
  <div class="timeline roles internships" role="list" aria-labelledby="-internships">
    <div class="position" role="listitem">
      <span>May 2026 – Present</span>
      <img src="/images/happywan.png" alt="" loading="lazy">
      <div>
        <strong class="role-line"><b class="role-tag">T-Star Intern</b> <span><a href="https://www.happywan.com/">HappyWan</a> · Alibaba Token Foundry</span></strong>
        <p>Developing the next generation of HappyWan video models</p>
      </div>
    </div>
    <div class="position" role="listitem">
      <span>Jan 2026 – May 2026</span>
      <img src="/images/kling.png" alt="" loading="lazy">
      <div><strong><a href="https://klingai.com/global/">Kling</a> · Kuaishou</strong><p>Autoregressive video generation and world models</p></div>
    </div>
  </div>
  <h3 class="label" id="-educations">Education</h3>
  <div class="timeline roles" role="list" aria-labelledby="-educations">
    <div class="position" role="listitem">
      <span>Sep 2023 – Present<small>Expected Jul 2028</small></span>
      <img src="/images/PKU%20logo.png" alt="" loading="lazy">
      <div>
        <strong>Peking University</strong>
        <p class="degree">Ph.D. student in Computer Science and Technology</p>
        <p>Institute for Artificial Intelligence</p>
      </div>
    </div>
    <div class="position" role="listitem">
      <span>Sep 2019 – Jul 2023</span>
      <img src="/images/TJU%20logo.png" alt="" loading="lazy">
      <div>
        <div class="school-line"><strong>Tianjin University</strong><strong class="rank">Rank 1/159</strong></div>
        <p class="degree">B.E. in Computer Science and Technology</p>
        <p>School of Future Technology</p>
      </div>
    </div>
  </div>
</section>

<section class="block" id="-honors-and-awards">
  <h2>Honors &amp; awards</h2>
  <dl class="awards timeline">
    <div class="award">
      <dt>Dec 2026</dt>
      <dd><strong>Taotian Scholarship of Peking University</strong><span><strong>8 graduate students</strong> selected each year at the <strong>institute level</strong></span></dd>
    </div>
    <div class="award">
      <dt>Oct 2025</dt>
      <dd><strong>Doctoral Dean’s Scholarship, Institute for Artificial Intelligence, Peking University</strong></dd>
    </div>
    <div class="award">
      <dt>Jun 2023</dt>
      <dd><strong>Outstanding Graduate of Tianjin University</strong></dd>
    </div>
    <div class="award">
      <dt>Dec 2022</dt>
      <dd><strong>National Scholarship</strong><span><strong>Top ~2%</strong> at the <strong>school level</strong></span></dd>
    </div>
    <div class="award">
      <dt>Dec 2021</dt>
      <dd><strong>National Scholarship</strong><span><strong>Top ~2%</strong> at the <strong>school level</strong></span></dd>
    </div>
    <div class="award">
      <dt>Dec 2021</dt>
      <dd><strong>Outstanding Student Pioneer of Tianjin University (Nomination Award)</strong><span><strong>5 nominees</strong> and 10 awardees <strong>university-wide</strong> each year</span></dd>
    </div>
    <div class="award">
      <dt>Aug 2021</dt>
      <dd><strong>First Prize, National Zhou Peiyuan Competition on Mechanics</strong><span>Approximately the <strong>top 0.3%</strong></span></dd>
    </div>
    <div class="award">
      <dt>Dec 2020</dt>
      <dd><strong>National Scholarship</strong><span><strong>Top ~2%</strong> at the <strong>school level</strong></span></dd>
    </div>
  </dl>
</section>
<div class="location">
  <span>{{ site.author.location }}</span>
  <div class="address">
    <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
    <button class="copy-email" type="button" hidden aria-label="Copy email address" title="Copy email address">
      <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1"/></svg>
    </button>
    <span class="copied" role="status"></span>
  </div>
</div>
<div class="map"><script type="text/javascript" id="clustrmaps" src="https://cdn.clustrmaps.com/map_v2.js?cl=9b6b48&w=a&t=n&d=-Yj2y8ATNu3_ZP_ifvFgzhjGrfygQELILQknou-AYAs&co=e3c887&w=400"></script></div>
{% include paper-viewer.html %}
{:/nomarkdown}
