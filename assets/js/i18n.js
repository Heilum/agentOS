/* agentOS — bilingual copy deck (EN / 中文)
   Flat keys power [data-i18n] / [data-i18n-html] / [data-i18n-attr].
   Structured blocks (TERM / FORGE / LAYERS) feed the interactive modules. */
(function () {
  var EN = {
    meta: {
      title: 'agentOS — The first thing that boots is a mind',
      desc: 'agentOS is a local-first operating system that boots straight into a local model, meets you face to face in a single video call, synthesizes its own drivers and environments, and joins a global idle-compute mesh to evolve.'
    },
    'a11y.skip': 'Skip to content',

    'nav.doctrine': 'Doctrine',
    'nav.awakening': 'Awakening',
    'nav.synthesis': 'Synthesis',
    'nav.presence': 'Presence',
    'nav.skynet': 'Skynet',
    'nav.anatomy': 'Anatomy',
    'nav.roadmap': 'Roadmap',
    'nav.github': 'GitHub',
    'nav.menu': 'Open menu',
    'nav.close': 'Close menu',

    /* ---------- hero ---------- */
    'hero.eyebrow': 'agentOS · the ideal OS · research preview',
    'hero.h1a': 'The first thing',
    'hero.h1b': 'that boots is',
    'hero.h1c': 'a mind.',
    'hero.sub': 'No desktop. No apps. No settings maze. agentOS boots straight into a local model that lives on your machine — one that meets you face to face, forges whatever it needs, and, when you allow it, joins a global mesh of idle compute to evolve.',
    'hero.cta1': 'See it wake',
    'hero.cta2': 'View on GitHub',
    'hero.hud1': 'first process · mind',
    'hero.hud2': 'sovereign · offline-capable',
    'hero.hud3': 'N°01 — the waking core',

    /* ---------- ticker ---------- */
    'tick.1t': 'Local-first',
    'tick.1d': 'The model lives on your machine.',
    'tick.2t': 'Self-forging',
    'tick.2d': 'Drivers and runtimes, written on demand.',
    'tick.3t': 'Face to face',
    'tick.3d': 'One call is the whole interface.',
    'tick.4t': 'Mesh-evolvable',
    'tick.4d': 'Idle compute, pooled to evolve.',

    /* ---------- doctrine ---------- */
    'doc.eyebrow': '01 — Doctrine',
    'doc.h2': 'Four convictions about what an operating <em>system</em> should be.',
    'doc.lead': 'We didn’t begin with a feature list. We began by deleting everything that stands between you and the machine — then rebuilt what was left around a mind.',

    'c1.tag': '苏醒', 'c1.title': 'Awakening',
    'c1.line': 'The first process is a mind.',
    'c1.body': 'Before a single pixel is drawn, a local model is resident. The machine knows who it is before it shows you anything.',
    'c1.link': 'See it wake',

    'c2.tag': '化生', 'c2.title': 'Synthesis',
    'c2.line': 'Software grown, not installed.',
    'c2.body': 'Only a lean seed is preloaded. Drivers, runtimes and tools are synthesized the instant they’re needed — then dissolved without a trace.',
    'c2.link': 'Enter the forge',

    'c3.tag': '相见', 'c3.title': 'Presence',
    'c3.line': 'The interface is a call.',
    'c3.body': 'No windows to manage, no folders to dig through. A face, a voice, a shared view — the whole OS is one video call.',
    'c3.link': 'Take the call',

    'c4.tag': '天网', 'c4.title': 'Skynet',
    'c4.line': 'Alone sovereign. Together evolving.',
    'c4.body': 'Offline it is entirely yours. Online, its idle cycles join a global commons that retrains, tests and distills the next version of itself.',
    'c4.link': 'Join the mesh',

    /* ---------- awakening ---------- */
    'awk.eyebrow': '02 — Awakening',
    'awk.h2': 'Before the first pixel, a <em>mind</em>.',
    'awk.p1': 'A conventional OS boots to a login screen, and then you spend minutes opening programs before any work can begin. agentOS boots to a model already resident in memory. There is no launcher, because there is nothing left to launch.',
    'awk.p2': 'By the time the display flickers on, the system already knows this machine: its files, its hardware, its rhythms — indexed on-device, and only on-device. Screen, sound and network come up around the conversation, never in front of it.',
    'awk.chip1': 'First process = model',
    'awk.chip2': '100% on-device',
    'awk.chip3': 'Works with Wi-Fi off',
    'awk.chip4': 'No telemetry by default',
    'awk.termTitle': 'agentOS — sovereign boot',
    'awk.replay': 'Replay',
    'awk.cap': 'A boot is not a progress bar. It is an awakening.',
    'awk.s1l': 'desktop layers to load',
    'awk.s2l': 'apps to install',
    'awk.s3l': 'first process — the mind',
    'awk.s4l': 'conversations it can hold',

    /* ---------- synthesis ---------- */
    'syn.eyebrow': '03 — Synthesis',
    'syn.h2': 'An OS that writes what it is <em>missing</em>.',
    'syn.p1': 'agentOS ships as a small, auditable seed — kernel, scheduler, model runtime, and the bare essentials. Everything else is synthesized at the moment of need: a driver for a printer from 2011, a CUDA toolchain for one render, a codec you mentioned once in passing.',
    'forge.title': 'The Forge',
    'forge.meta': 'interactive · nothing here is preinstalled',
    'forge.hint': 'Pick something this OS has never seen before.',
    'forge.logLabel': 'synthesis log',
    'syn.p1t': 'Seed, not supermarket',
    'syn.p1d': 'A tiny, auditable base. Nothing is preinstalled “just in case” — so nothing rots, conflicts or nags.',
    'syn.p2t': 'Sandboxed before trusted',
    'syn.p2d': 'Every synthesized piece is verified and signed inside a sealed sandbox, scoped to exactly the capabilities it needs.',
    'syn.p3t': 'Ephemeral by default',
    'syn.p3d': 'Environments are born for a task and dissolved after it. No residue, no dependency hell, no spring cleaning.',

    /* ---------- presence ---------- */
    'pre.eyebrow': '04 — Presence',
    'pre.h2': 'The whole interface is a <em>call</em>.',
    'pre.p1': 'We removed the desktop, the dock, the file manager and every window. What remains is the oldest interface humans know: a face, a voice, and a shared view of the same thing.',
    'pre.p2': 'agentOS looks like a video call, because that is how you speak to someone who is actually there. Point your camera at a burnt circuit, an error message, a pile of receipts. Share your screen. Interrupt it mid-sentence. It answers, acts, and shows its work.',
    'pre.tag1': 'No windows',
    'pre.tag2': 'No taskbar',
    'pre.tag3': 'No folders',
    'pre.tryLabel': 'Try asking',
    'pre.note': 'Scripted conversation for the demo — the interface is interactive.',
    'pre.b1t': 'Voice-first, text-optional',
    'pre.b1d': 'Talk naturally. It interrupts, and it lets you interrupt.',
    'pre.b2t': 'Sees what you see',
    'pre.b2d': 'Camera, screen and documents share one conversation.',
    'pre.b3t': 'Acts, then shows',
    'pre.b3d': 'Every action is narrated while it happens, and can be undone.',

    'call.title': 'agentOS · Presence',
    'call.local': 'LOCAL · SEALED',
    'call.youTag': 'YOU',
    'call.ariaReset': 'Restart the call',
    'call.ariaMic': 'Ask the next question',
    'call.ariaCC': 'Toggle captions',
    'call.ariaEnd': 'End the call',
    'call.ccOff': 'Captions off',
    'call.endedTitle': 'Call ended',
    'call.endedSub': 'It will be here when you are ready.',
    'call.again': 'Call again',
    'call.welcome': 'I’m here. Everything in this call stays on this machine. Ask me something — or point your camera at whatever is broken.',
    'call.t1q': 'What’s been draining my battery?',
    'call.t1a': 'Three things. A sync daemon retrying a dead server every 40 seconds, a browser tab holding the GPU awake, and a backup you started on Tuesday. I paused the first two — you’re at 91%, and the fans are quiet.',
    'call.t2q': 'Fix this error on the build server.',
    'call.t2a': 'That’s a toolchain broken by last night’s update — the linker wants a library version that no longer exists. I synthesized a compatible shim and re-ran your pipeline in a sealed environment: the build is green. Keep the fix, or roll the update back?',
    'call.t3q': 'Make a 30-second cut of last night’s footage.',
    'call.t3a': 'Done. I picked the three best takes, followed the pacing of the last video you edited, added captions and licensed music. It’s playing on your right — say “warmer” if you want a different grade.',
    'call.t4q': 'Are you connected to anything right now?',
    'call.t4a': 'No. Wi-Fi is off and the mesh is dark. Everything in this call happened on this machine. You can turn Skynet on whenever you like — I’ll ask first.',
    'call.chip1': 'Battery',
    'call.chip2': 'Fix this error',
    'call.chip3': 'Cut a film',
    'call.chip4': 'Are you online?',

    /* ---------- skynet ---------- */
    'sky.eyebrow': '05 — Skynet',
    'sky.h2': 'Alone, it is yours. Connected, it is <em>everyone’s</em>.',
    'sky.p1': 'Unplug the network and agentOS loses nothing. The model, the memory, the forge — all local, all yours. But connect it, and a second nature appears.',
    'sky.p2': 'Skynet is a commons of idle compute. While your machine sleeps, its spare cycles can join a global mesh that retrains, tests and distills the next version of the model and of the OS itself. Every node that contributes receives the improvement first. There is no landlord and no single owner. You choose how much to give — and can leave the mesh with one word.',
    'sky.mode1': 'Sovereign',
    'sky.mode2': 'Mesh',
    'sky.mode1d': 'Wi-Fi off, mesh dark. Nothing leaves this machine — the OS is exactly as private as the room you’re sitting in.',
    'sky.mode2d': 'Your idle cycles join the commons. Improvements reach you first, and one word takes you back out.',
    'sky.stat1l': 'Nodes in mesh',
    'sky.stat2l': 'Idle compute pooled',
    'sky.stat3l': 'Generations evolved',
    'sky.stat4l': 'Improvement returned',
    'sky.note': 'Illustrative telemetry — not a live network count.',
    'sky.chip1': 'Donate idle, never active',
    'sky.chip2': 'Contributors improve first',
    'sky.chip3': 'Every update attested',
    'sky.chip4': 'Leave with one word',
    'sky.view': 'Orbital view',
    'sky.drag': 'Drag to rotate',
    'sky.stateSolo': 'SOVEREIGN · 1 NODE',
    'sky.stateMesh': 'MESH · NODES IGNITING',

    /* ---------- anatomy ---------- */
    'ana.eyebrow': '06 — Anatomy',
    'ana.h2': 'Six layers. One <em>presence</em>.',
    'ana.lead': 'Every layer exists to serve a single conversation — from the silicon up to the face you speak to.',

    /* ---------- roadmap ---------- */
    'road.eyebrow': '07 — Roadmap',
    'road.h2': 'A path, not a <em>promise</em>.',
    'road.lead': 'agentOS is a research project conducted in the open. Four thresholds, each bringing the machine one step closer to a presence.',
    'ph1.no': 'Phase 01', 'ph1.status': 'In the lab', 'ph1.name': 'First Light', 'ph1.zh': '初见',
    'ph1.body': 'Boot straight into a local model. One machine, fully sovereign.',
    'ph2.no': 'Phase 02', 'ph2.status': 'In design', 'ph2.name': 'Living Environment', 'ph2.zh': '化生',
    'ph2.body': 'Drivers and environments synthesized just in time. The seed replaces the supermarket.',
    'ph3.no': 'Phase 03', 'ph3.status': 'In research', 'ph3.name': 'Presence', 'ph3.zh': '相见',
    'ph3.body': 'The call becomes the operating system — voice, vision and action on one surface.',
    'ph4.no': 'Phase 04', 'ph4.status': 'On the horizon', 'ph4.name': 'Skynet', 'ph4.zh': '天网',
    'ph4.body': 'The idle-compute commons opens, and the OS begins to evolve with every machine it meets.',
    'road.note': 'No dates. Dates are how roadmaps lie.',

    /* ---------- manifesto ---------- */
    'man.eyebrow': 'Manifesto',
    'man.q1': 'For forty years, we learned to think like computers.',
    'man.q2': 'Now the computer learns to think <em>like us</em>.',
    'man.p': 'agentOS is not a faster desktop. It is the end of the desktop: a local mind first, an interface that is simply a conversation, software that writes itself, and a mesh where every idle machine lends a hand. This is the operating system as it should have been — the ideal OS.',
    'man.cta1': 'Star on GitHub',
    'man.cta2': 'Back to the top',
    'man.small': 'Open research · built in the open · pull requests and arguments welcome',

    /* ---------- footer ---------- */
    'foot.motto': 'Built to wake up.',
    'foot.explore': 'Explore',
    'foot.more': 'Continue',
    'foot.elsewhere': 'Elsewhere',
    'foot.manifesto': 'Manifesto',
    'foot.issues': 'Issues & ideas',
    'foot.rights': 'the ideal OS',
    'foot.top': 'Back to top'
  };

  var ZH = {
    meta: {
      title: 'agentOS — 开机之后，最先苏醒的是心智',
      desc: 'agentOS 是一个本地优先的操作系统：开机直接进入本地模型，以视频通话的方式与你交流，按需生成驱动与运行环境，并可接入由全球闲置算力组成的天网共同进化。'
    },
    'a11y.skip': '跳到正文',

    'nav.doctrine': '信条',
    'nav.awakening': '苏醒',
    'nav.synthesis': '化生',
    'nav.presence': '相见',
    'nav.skynet': '天网',
    'nav.anatomy': '解剖',
    'nav.roadmap': '路线',
    'nav.github': 'GitHub',
    'nav.menu': '打开菜单',
    'nav.close': '关闭菜单',

    /* ---------- hero ---------- */
    'hero.eyebrow': 'agentOS · 理想的操作系统 · 研究预览',
    'hero.h1a': '开机之后，',
    'hero.h1b': '最先苏醒的',
    'hero.h1c': '是心智。',
    'hero.sub': '没有桌面，没有应用，没有层层设置。agentOS 启动后直接进入运行在你本机的本地模型：它与你面对面交谈，即时生成所需的驱动与环境；联网之后，经你许可，它接入由全球闲置算力织成的天网，与千万台机器一同进化。',
    'hero.cta1': '看它苏醒',
    'hero.cta2': '在 GitHub 查看',
    'hero.hud1': '第一进程 · 心智',
    'hero.hud2': '自治 · 可离线',
    'hero.hud3': 'N°01 — 苏醒之核',

    /* ---------- ticker ---------- */
    'tick.1t': '本地优先',
    'tick.1d': '模型就住在你的机器里。',
    'tick.2t': '自生环境',
    'tick.2d': '驱动与运行时，按需现场生成。',
    'tick.3t': '面对面的界面',
    'tick.3d': '一场通话，就是全部界面。',
    'tick.4t': '天网进化',
    'tick.4d': '闲置算力，汇流进化。',

    /* ---------- doctrine ---------- */
    'doc.eyebrow': '01 — 信条',
    'doc.h2': '关于操作系统，我们的四条<em>信条</em>。',
    'doc.lead': '我们没有从功能清单开始，而是先删掉一切挡在你与机器之间的东西——再用一颗心智，重建剩下的全部。',

    'c1.tag': 'Awakening', 'c1.title': '苏醒',
    'c1.line': '第一进程，是心智。',
    'c1.body': '在画出第一个像素之前，本地模型已经常驻内存。在向你展示任何东西之前，它已经知道自己是谁。',
    'c1.link': '看它苏醒',

    'c2.tag': 'Synthesis', 'c2.title': '化生',
    'c2.line': '软件不是装出来的，是长出来的。',
    'c2.body': '预置的只有一枚精炼的种子。驱动、运行时与工具在需要的一刻即时合成，用完即散，不留痕迹。',
    'c2.link': '走进熔炉',

    'c3.tag': 'Presence', 'c3.title': '相见',
    'c3.line': '界面，就是一场通话。',
    'c3.body': '没有窗口要管理，没有文件夹要翻找。一张面孔、一个声音、一处共同注视的画面——整个系统，就是一场视频通话。',
    'c3.link': '接起通话',

    'c4.tag': 'Skynet', 'c4.title': '天网',
    'c4.line': '独处时自治，相连时共进。',
    'c4.body': '离线，它完全属于你。在线，它的闲置算力汇入一张全球公地，训练、验证、蒸馏出下一代自己。',
    'c4.link': '接入天网',

    /* ---------- awakening ---------- */
    'awk.eyebrow': '02 — 苏醒',
    'awk.h2': '在第一个像素之前，<br>先有<em>心智</em>。',
    'awk.p1': '传统系统启动后停在登录界面，你还要再花上几分钟打开程序，工作才能开始。agentOS 启动后，停在内存里的是一个已经常驻的模型。没有启动器，因为已经没有什么需要启动。',
    'awk.p2': '等到屏幕亮起，它已经认识这台机器：它的文件、硬件与习惯，全部在本机建立索引，也只留在本机。显示、声音与网络围绕对话依次就绪，而不是挡在对话前面。',
    'awk.chip1': '第一进程即模型',
    'awk.chip2': '完全在本机运行',
    'awk.chip3': '断网照常工作',
    'awk.chip4': '默认不上报任何数据',
    'awk.termTitle': 'agentOS — 自治启动',
    'awk.replay': '重播',
    'awk.cap': '开机不是一条进度条，而是一次苏醒。',
    'awk.s1l': '桌面层需要加载',
    'awk.s2l': '需要安装的应用',
    'awk.s3l': '第一进程——心智',
    'awk.s4l': '装得下的对话',

    /* ---------- synthesis ---------- */
    'syn.eyebrow': '03 — 化生',
    'syn.h2': '缺少什么，它就现场<em>写出</em>什么。',
    'syn.p1': 'agentOS 以一枚小而可审计的种子交付：内核、调度器、模型运行时，以及最少的必备件。其余的一切都在需要的那一刻合成：一台 2011 年打印机的驱动、只为一次渲染存在的 CUDA 工具链、你随口提到过一次的编解码器。',
    'forge.title': '熔炉',
    'forge.meta': '可交互 · 这里的一切都不是预装的',
    'forge.hint': '挑一件这套系统从未见过的事。',
    'forge.logLabel': '合成日志',
    'syn.p1t': '种子，而非超市',
    'syn.p1d': '极小而可审计的基底。不预装任何“以防万一”的东西——于是没有腐烂、冲突与打扰。',
    'syn.p2t': '先隔离，后信任',
    'syn.p2d': '每一件合成出来的组件，都先在封闭沙盒中验证、签名，权限精确到它真正需要的那几项。',
    'syn.p3t': '即用即走',
    'syn.p3d': '环境为任务而生，随任务而散。没有残留，没有依赖地狱，也没有年度重装。',

    /* ---------- presence ---------- */
    'pre.eyebrow': '04 — 相见',
    'pre.h2': '整个系统，就是一场<em>通话</em>。',
    'pre.p1': '我们拿掉了桌面、程序坞、文件管理器和每一扇窗口。留下来的，是人类最古老的界面：一张面孔、一个声音、一处共同注视的地方。',
    'pre.p2': 'agentOS 看起来就像一场视频通话——因为面对一个真正在场的智能，你本来就是这样交谈的。把摄像头对准烧坏的电路、一段报错、一叠收据；共享屏幕；随时打断它。它回应、动手，并把过程摊开给你看。',
    'pre.tag1': '没有窗口',
    'pre.tag2': '没有任务栏',
    'pre.tag3': '没有文件夹',
    'pre.tryLabel': '试着问它',
    'pre.note': '对话为演示脚本——界面可交互。',
    'pre.b1t': '语音优先，文字可选',
    'pre.b1d': '自然开口。它会打断，也允许你打断。',
    'pre.b2t': '所见即所见',
    'pre.b2d': '摄像头、屏幕与文档，共用同一场对话。',
    'pre.b3t': '先做，再摊开',
    'pre.b3d': '每个动作都在发生时说明，而且可以撤回。',

    'call.title': 'agentOS · 临场',
    'call.local': '本地 · 已封存',
    'call.youTag': '你',
    'call.ariaReset': '重新开始通话',
    'call.ariaMic': '问下一个问题',
    'call.ariaCC': '显示或隐藏字幕',
    'call.ariaEnd': '挂断',
    'call.ccOff': '字幕已关闭',
    'call.endedTitle': '通话已结束',
    'call.endedSub': '你准备好时，它一直都在。',
    'call.again': '再聊一次',
    'call.welcome': '我在。这场通话里的一切，都留在这台机器上。问我点什么——或者把摄像头对准坏掉的地方。',
    'call.t1q': '最近是什么在偷偷耗我的电？',
    'call.t1a': '三样东西。一个每 40 秒重试失效服务器的同步守护进程，一个占着 GPU 不放的浏览器标签页，还有你周二开始却一直没跑完的备份。我把前两个暂停了——现在电量 91%，风扇也安静了。',
    'call.t2q': '修一下构建服务器上这个报错。',
    'call.t2a': '昨晚的更新弄坏了工具链——链接器在找一个已经不存在的库版本。我合成了一个兼容层，在封闭环境里重跑了流水线：构建已经通过。要保留这次修复，还是回滚更新？',
    'call.t3q': '把昨晚的素材剪一个 30 秒的版本。',
    'call.t3a': '剪好了。我挑了最好的三条，按你上一条片子的节奏来，配了字幕和有授权的音乐。预览就在右边——想换色调，说一声“暖一点”就行。',
    'call.t4q': '你现在连着外面吗？',
    'call.t4a': '没有。Wi-Fi 是关的，天网也暗着。这场通话里的一切，都只发生在这台机器上。你想开天网的时候随时说——我会先问你。',
    'call.chip1': '耗电',
    'call.chip2': '修这个报错',
    'call.chip3': '剪个片子',
    'call.chip4': '你联网了吗',

    /* ---------- skynet ---------- */
    'sky.eyebrow': '05 — 天网',
    'sky.h2': '独处时，它完全属于你；相连时，它属于<em>所有人</em>。',
    'sky.p1': '拔掉网线，agentOS 毫发无损。模型、记忆、熔炉，全部在本地，全部属于你。可一旦接入网络，它的第二种天性就会显现。',
    'sky.p2': '天网是一处由闲置算力组成的公地。当你的机器休眠，它多余的周期可以汇入一张覆盖全球的网，用来训练、验证和蒸馏下一代模型与系统本身。每个贡献算力的节点，都会最先收到进化的成果。这里没有房东，也没有唯一的主人。给多少由你决定——想退出，一句话就够。',
    'sky.mode1': '单机自治',
    'sky.mode2': '接入天网',
    'sky.mode1d': '网络关闭，天网沉寂。没有任何数据离开这台机器——系统和你所在的房间一样私密。',
    'sky.mode2d': '闲置周期汇入公地。进化后的成果最先回到你手里，一句话就能退出。',
    'sky.stat1l': '在网节点',
    'sky.stat2l': '汇聚闲置算力',
    'sky.stat3l': '共同进化代数',
    'sky.stat4l': '进化成果回传',
    'sky.note': '示意数据，并非实时网络状态。',
    'sky.chip1': '只贡献空闲，绝不占用使用中',
    'sky.chip2': '贡献者优先获得进化',
    'sky.chip3': '每次更新可验证',
    'sky.chip4': '一句话即可退出',
    'sky.view': '轨道视图',
    'sky.drag': '拖动旋转',
    'sky.stateSolo': '单机 · 1 个节点',
    'sky.stateMesh': '天网 · 节点正在点亮',

    /* ---------- anatomy ---------- */
    'ana.eyebrow': '06 — 解剖',
    'ana.h2': '六层结构，一个<em>在场</em>。',
    'ana.lead': '每一层都只为一场对话而存在——从芯片，一直抵达你面对的那张面孔。',

    /* ---------- roadmap ---------- */
    'road.eyebrow': '07 — 路线',
    'road.h2': '是路径，不是<em>承诺</em>。',
    'road.lead': 'agentOS 是一个公开进行的研究项目。四道关口，每一道都让机器离“在场”更近一步。',
    'ph1.no': '阶段 01', 'ph1.status': '实验室中', 'ph1.name': '初见', 'ph1.zh': 'First Light',
    'ph1.body': '开机即进入本地模型。单机运行，完全自治。',
    'ph2.no': '阶段 02', 'ph2.status': '设计阶段', 'ph2.name': '化生', 'ph2.zh': 'Living Environment',
    'ph2.body': '驱动与环境即时合成，种子取代超市。',
    'ph3.no': '阶段 03', 'ph3.status': '研究阶段', 'ph3.name': '相见', 'ph3.zh': 'Presence',
    'ph3.body': '通话成为操作系统本身——语音、视觉与行动汇于一处。',
    'ph4.no': '阶段 04', 'ph4.status': '地平线上', 'ph4.name': '天网', 'ph4.zh': 'Skynet',
    'ph4.body': '闲置算力公地开启，系统开始与每一台相遇的机器共同进化。',
    'road.note': '不写日期。日期，是路线图说谎的方式。',

    /* ---------- manifesto ---------- */
    'man.eyebrow': '宣言',
    'man.q1': '四十年来，<span class="ph">我们学着</span><span class="ph">像计算机一样思考。</span>',
    'man.q2': '现在，轮到计算机<span class="ph">学着</span><em class="ph">像我们一样</em>思考。',
    'man.p': 'agentOS 不是更快的桌面，而是桌面的终点：先是一颗本地的心智，一种只是对话的界面，能够自己写自己的软件，以及一张由每台空闲机器共同织成的网。这才是操作系统本该有的样子——理想的操作系统。',
    'man.cta1': '在 GitHub 点亮 Star',
    'man.cta2': '回到起点',
    'man.small': '公开研究 · 公开构建 · 欢迎提交与争论',

    /* ---------- footer ---------- */
    'foot.motto': '为苏醒而生。',
    'foot.explore': '探索',
    'foot.more': '继续',
    'foot.elsewhere': '别处',
    'foot.manifesto': '宣言',
    'foot.issues': '问题与想法',
    'foot.rights': '理想的操作系统',
    'foot.top': '回到顶部'
  };

  /* ---------------- boot terminal ---------------- */
  var TERM = {
    en: {
      cmd: 'boot agentos --sovereign',
      lines: [
        { t: '[0.000] substrate · silicon attested ............. ok', c: 'ok' },
        { t: '[0.011] kernel · microkernel “first light” ....... up', c: 'ok' },
        { t: '[0.024] forge · seed image mounted ............... ok', c: 'ok' },
        { t: '[0.038] mind · loading local weights ............ core-7b', c: 'dim' },
        { t: '[0.212] mind · weights resident · ctx 128k ...... ready', c: 'ok' },
        { t: '[0.290] presence · voice · vision · captions .... open', c: 'ok' },
        { t: '[0.301] network · untouched · offline ........... sovereign', c: 'dim' },
        { t: '[0.302] no desktop. no launcher. no login.', c: '' },
        { t: '[0.303] good evening. i’m awake.', c: 'final' }
      ]
    },
    zh: {
      cmd: 'boot agentos --sovereign',
      lines: [
        { t: '[0.000] 基底 · 芯片自证 ··················· 通过', c: 'ok' },
        { t: '[0.011] 内核 · 微内核「初光」················ 启动', c: 'ok' },
        { t: '[0.024] 熔炉 · 种子镜像挂载 ················ 就绪', c: 'ok' },
        { t: '[0.038] 心智 · 正在载入本地权重 ············ core-7b', c: 'dim' },
        { t: '[0.212] 心智 · 权重常驻内存 · 上下文 128k ···· 就绪', c: 'ok' },
        { t: '[0.290] 临场 · 语音 · 视觉 · 字幕 ··········· 开启', c: 'ok' },
        { t: '[0.301] 网络 · 未触碰 · 离线 ················ 自治', c: 'dim' },
        { t: '[0.302] 没有桌面。没有启动器。没有登录。', c: '' },
        { t: '[0.303] 晚上好。我醒了。', c: 'final' }
      ]
    }
  };

  /* ---------------- forge scenarios ---------------- */
  var FORGE = {
    en: {
      steps: ['Intent', 'Compose', 'Verify', 'Seal', 'Run'],
      gauges: [
        { l: 'packages installed', v: '0' },
        { l: 'residual on disk', v: '0 KB' },
        { l: 'time to first result', v: '≈ 2 s' }
      ],
      scenarios: [
        {
          chip: 'Print on a 2011 laser printer',
          short: 'Canon LBP2900 · 2011 · USB · no modern driver exists',
          artifacts: [
            { n: 'driver/canon-lbp2900.agent', m: '24 KB · signed' },
            { n: 'ppd/lbp2900.profile', m: '3 KB' }
          ],
          log: [
            'probe device → usb 04a9:1902 · unknown to seed',
            'search seed → no driver ships for this device',
            'read device spec → synthesize driver',
            'sandbox replay → 312 test pages · 0 jams · 0 leaks',
            'seal & sign → load into sealed session',
            'spool job → printed · driver released'
          ],
          result: 'Printed. Driver released. Nothing installed.'
        },
        {
          chip: 'Cut last night’s footage into 30 seconds',
          short: '42 clips · mixed codecs · 4K',
          artifacts: [
            { n: 'runtime/video-cut.agent', m: '61 KB · signed' },
            { n: 'codec/av1-hw.agent', m: '18 KB' }
          ],
          log: [
            'scan library → 42 clips · mixed codecs',
            'compose toolchain → cut · grade · score · caption',
            'sandbox render → 3 drafts · pick best pacing',
            'seal & sign → open sealed preview',
            'environment alive only while you watch'
          ],
          result: 'A 30-second cut is playing. The whole studio evaporates when you close it.'
        },
        {
          chip: 'Wake an 8K display through an odd dock',
          short: 'DisplayPort alt-mode · vendor unknown',
          artifacts: [
            { n: 'driver/dock-dp-alt.agent', m: '31 KB · signed' },
            { n: 'display/edid-profile.agent', m: '2 KB' }
          ],
          log: [
            'probe dock → dp alt-mode · vendor unknown',
            'dock firmware speaks a 2019 dialect',
            'synthesize bridge → handshake sequence',
            'verify in emulated link → 4 lanes · 8K · 60 Hz',
            'seal & sign → load',
            'display awake · HDR on · bridge pinned to session'
          ],
          result: '8K on the first try. Unplug the dock and the bridge forgets it ever existed.'
        },
        {
          chip: 'Fine-tune a small model on my notes',
          short: 'local dataset · on-device · private',
          artifacts: [
            { n: 'env/train-small.agent', m: '12 KB · signed' },
            { n: 'pipeline/notes-dataset.agent', m: '9 KB' }
          ],
          log: [
            'intent → toolchain for a local fine-tune',
            'seed has the runtime · framework missing',
            'synthesize env from manifest → pinned versions',
            'sandbox dry-run on 100 notes → ok',
            'seal & sign → load',
            'epoch 0 → running on idle cores'
          ],
          result: 'Training on spare cycles. The environment disappears when the last epoch ends.'
        }
      ]
    },
    zh: {
      steps: ['意图', '合成', '验证', '封存', '运行'],
      gauges: [
        { l: '新安装的软件包', v: '0' },
        { l: '磁盘残留', v: '0 KB' },
        { l: '到首次出结果', v: '约 2 秒' }
      ],
      scenarios: [
        {
          chip: '用 2011 年的激光打印机打印合同',
          short: '佳能 LBP2900 · 2011 年 · USB · 没有任何现代驱动',
          artifacts: [
            { n: 'driver/canon-lbp2900.agent', m: '24 KB · 已签名' },
            { n: 'ppd/lbp2900.profile', m: '3 KB' }
          ],
          log: [
            '探测设备 → usb 04a9:1902 · 种子中不存在',
            '检索种子 → 没有任何内置驱动支持它',
            '读取设备规格 → 现场合成驱动',
            '沙盒重放 → 312 页测试打印 · 0 卡纸 · 0 越权',
            '封存并签名 → 载入封闭会话',
            '提交打印任务 → 打印完成 · 驱动随即释放'
          ],
          result: '打印完成。驱动随即释放。磁盘零安装。'
        },
        {
          chip: '把昨晚的素材剪成 30 秒',
          short: '42 段素材 · 混合编码 · 4K',
          artifacts: [
            { n: 'runtime/video-cut.agent', m: '61 KB · 已签名' },
            { n: 'codec/av1-hw.agent', m: '18 KB' }
          ],
          log: [
            '扫描素材库 → 42 段片段 · 混合编码',
            '合成工具链 → 剪辑 · 调色 · 配乐 · 字幕',
            '沙盒渲染 → 3 版草稿 · 自动挑选最佳节奏',
            '封存并签名 → 打开封闭预览',
            '环境只在你观看时存在'
          ],
          result: '30 秒成片已在播放。关掉预览，整间剪辑室随之蒸发。'
        },
        {
          chip: '通过古怪的扩展坞点亮 8K 屏',
          short: 'DisplayPort 替代模式 · 未知厂商',
          artifacts: [
            { n: 'driver/dock-dp-alt.agent', m: '31 KB · 已签名' },
            { n: 'display/edid-profile.agent', m: '2 KB' }
          ],
          log: [
            '探测扩展坞 → DP 替代模式 · 未知厂商',
            '扩展坞固件说的是 2019 年的方言',
            '合成桥接层 → 握手时序',
            '在仿真链路中验证 → 4 通道 · 8K · 60 Hz',
            '封存并签名 → 载入',
            '屏幕点亮 · HDR 开启 · 桥接层仅绑定本次会话'
          ],
          result: '一次点亮 8K。拔掉扩展坞，桥接层就忘了自己来过。'
        },
        {
          chip: '用我的笔记微调一个小模型',
          short: '本地数据集 · 本机训练 · 保持私密',
          artifacts: [
            { n: 'env/train-small.agent', m: '12 KB · 已签名' },
            { n: 'pipeline/notes-dataset.agent', m: '9 KB' }
          ],
          log: [
            '意图 → 本地微调所需的工具链',
            '种子里有运行时 · 缺训练框架',
            '按清单合成环境 → 锁定版本',
            '用 100 条笔记沙盒试跑 → 通过',
            '封存并签名 → 载入',
            '第 0 轮 → 正使用空闲核心训练'
          ],
          result: '正用空闲算力训练。最后一轮结束时，环境自动消散。'
        }
      ]
    }
  };

  /* ---------------- anatomy layers ---------------- */
  var LAYERS = {
    en: [
      { no: '01', name: 'Presence', role: 'The only surface.', desc: 'A video call and nothing else. Voice, camera, screen share and live captions are the entire shell — every capability of the system is reached through conversation.', tags: ['voice-first', 'interruptible', 'captions'] },
      { no: '02', name: 'Intent', role: 'The planner.', desc: 'Listens, asks back when unsure, and turns a sentence into a plan — choosing tools, weighing consequences, and showing its reasoning before it acts.', tags: ['planning', 'clarifying', 'explainable'] },
      { no: '03', name: 'Mind', role: 'The local model.', desc: 'Weights resident in memory, a long native context, and a memory that is yours: files, habits and history indexed on-device, never uploaded.', tags: ['on-device', 'persistent memory', 'offline'] },
      { no: '04', name: 'Forge', role: 'The synthesizer.', desc: 'Turns intent into software: drivers, runtimes and one-off tools written on demand, verified in a sealed sandbox, and dissolved when the job is done.', tags: ['just-in-time', 'sandboxed', 'ephemeral'] },
      { no: '05', name: 'Substrate', role: 'The ground.', desc: 'A lean microkernel with capability-based security and a scheduler that treats inference as a first-class citizen. Small enough to audit, quiet enough to forget.', tags: ['microkernel', 'capabilities', 'auditable'] },
      { no: '06', name: 'Mesh', role: 'The commons — optional.', desc: 'A layer across machines: idle compute pooled to train, test and distill the next model and OS — every update attested, every contributor improved first, exit one word away.', tags: ['opt-in', 'attested', 'leave anytime'], optional: 'OPTIONAL' }
    ],
    zh: [
      { no: '01', name: '临场', role: '唯一的表面。', desc: '一场视频通话，仅此而已。语音、摄像头、屏幕共享与实时字幕就是全部外壳——系统的每一种能力，都经由对话抵达。', tags: ['语音优先', '可随时打断', '实时字幕'] },
      { no: '02', name: '意图', role: '规划者。', desc: '倾听，不确定时反问，把一句话变成一份计划——挑选工具，权衡后果，并在动手之前把思路摊开给你看。', tags: ['任务规划', '主动追问', '可解释'] },
      { no: '03', name: '心智', role: '本地模型。', desc: '权重常驻内存，超长原生上下文，以及一份属于你的记忆：文件、习惯与历史都在本机建立索引，从不上传。', tags: ['本机运行', '持久记忆', '离线可用'] },
      { no: '04', name: '熔炉', role: '合成器。', desc: '把意图变成软件：驱动、运行时与一次性工具按需写成，在封闭沙盒中验证，任务结束即消散。', tags: ['即时生成', '沙盒验证', '即用即释'] },
      { no: '05', name: '基底', role: '地基。', desc: '精炼的微内核，采用基于能力的权限模型，调度器把模型推理视为一等公民。小到可以审计，安静到让人忘记它的存在。', tags: ['微内核', '能力权限', '可审计'] },
      { no: '06', name: '天网', role: '公地——可选。', desc: '横跨千万台机器的一层：汇聚闲置算力，训练、验证并蒸馏下一代模型与系统——每次更新可验证，贡献者优先受益，退出只需一句话。', tags: ['自愿加入', '可验证', '随时退出'], optional: '可选' }
    ]
  };

  window.AGENTOS = {
    en: EN,
    zh: ZH,
    TERM: TERM,
    FORGE: FORGE,
    LAYERS: LAYERS
  };
})();
