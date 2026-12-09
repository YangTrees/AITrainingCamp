// Generated from content/next-curriculum-design.json. Keep legacy IDs and files intact.
export const nextLessons=[
  {
    "designKey": "next-01",
    "number": 1,
    "track": "low",
    "module": "认识AI",
    "title": "和点点写一首校园小诗",
    "goals": [
      "认识文字AI的输入与输出",
      "给出主题和具体内容",
      "读懂并选择自己的诗稿"
    ],
    "conceptQuestion": "补充主题和条件，为什么会影响AI写出的诗？",
    "narration": "文字大模型先从大量文字中学习表达规律，使用时会根据当前的文字和要求接着生成内容。它能把“小树、书包、铃声”写成诗，也可能写得不合心意。补充条件会影响接下来的回答；生成的文字还要自己读。",
    "diagramAndExperiment": "展示“主题与要求→模型结合上下文生成→诗稿”。同一个校园主题，先看“写首诗”，再看“写四行，出现小树、书包和铃声”；讲解后让学生找出两种要求分别限制了什么。预制诗稿明确标注为课堂对照，不伪装成现场生成。",
    "demonstrationAndGuide": "看一张能读清四行诗的诗卡。老师示范输入、发送、继续对话；说明希望换哪一行，并检查其他三行是否保留。",
    "practiceAndUpgrade": "换个校园场景写诗。选操场、午后教室或放学路上的一个场景，自己挑三样东西。读完诗，再请AI把其中一句改得更像你会说的话。",
    "promptTemplate": "帮我写一首关于〔校园场景〕的四行小诗，出现〔三样事物〕，用我能听懂的话。我读完后会告诉你想改哪一句。先给文字，不配图。",
    "artifactAndChecks": "校园小诗卡；①四行都写校园里的事；②每行读得通，不堆词；③说得出你改过哪一句、为什么改。",
    "reusableLegacySources": [
      "earth-01",
      "earth-02"
    ],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      11,
      14,
      17
    ],
    "implementationStatus": "design-only",
    "subtitle": "LLM 大语言模型 · 文字生成",
    "id": "earth-v2-01",
    "introduction": {
      "title": "读诗会要开始了",
      "background": "班级要办一次小小读诗会。团团想写写自己的校园，纸上记下了小树、书包和铃声，可第一句怎么写呢？",
      "tuantuan": "我想写一首我们班自己的诗。",
      "diandian": "可以请文字AI帮忙。诗里写什么、留下哪几句，由你来选。",
      "mission": "写四行校园小诗，排成一张诗卡。"
    },
    "entryRoute": "#lesson/earth-v2-01/intro",
    "contentKey": "campus-poem",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 1,
    "globalNumber": 1,
    "concept": {
      "question": "补充主题和条件，为什么会影响AI写出的诗？",
      "narration": "文字大模型先从大量文字中学习表达规律，使用时会根据当前的文字和要求接着生成内容。它能把“小树、书包、铃声”写成诗，也可能写得不合心意。补充条件会影响接下来的回答；生成的文字还要自己读。",
      "diagram": [
        "主题与事物",
        "结合上下文生成",
        "读诗作选择"
      ],
      "experiment": {
        "nodes": [
          "主题与事物",
          "结合上下文生成",
          "读诗作选择"
        ],
        "title": "把要求说得更清楚",
        "options": [
          {
            "label": "只说“写首诗”",
            "output": "清风吹过山岗\n月亮照着远方\n花儿轻轻歌唱\n梦在天空飘荡",
            "why": "主题太宽，诗里没有你的学校。"
          },
          {
            "label": "加入校园、三样事物和四行",
            "output": "小树伸个懒腰\n书包陪我走进学校\n铃声叮叮叫我早\n新的一天在招手",
            "why": "主题、事物和行数都限制了这份课堂诗稿。"
          }
        ]
      },
      "takeaway": [
        "主题太宽，诗里没有你的学校。",
        "主题、事物和行数都限制了这份课堂诗稿。"
      ]
    },
    "demonstration": {
      "component": "poem",
      "legacyMaterial": 1
    },
    "requiredCapabilities": [
      "text_generation"
    ],
    "uses": [],
    "kind": "text",
    "practiceType": "poem",
    "programMode": null,
    "sourceNumber": 1,
    "sourceId": "earth-01",
    "coverSrc": "./assets/brand/covers/course-01.jpg",
    "outcome": "校园小诗卡",
    "checks": [
      "四行都写校园里的事",
      "每行读得通，不堆词",
      "说得出你改过哪一句、为什么改"
    ],
    "summary": "认识文字AI的输入与输出；给出主题和具体内容；读懂并选择自己的诗稿",
    "group": "认识AI",
    "type": "主题实践",
    "elective": false,
    "prompt": "帮我写一首关于〔校园场景〕的四行小诗，出现〔三样事物〕，用我能听懂的话。我读完后会告诉你想改哪一句。先给文字，不配图。",
    "standardPrompt": "帮我写一首关于〔校园场景〕的四行小诗，出现〔三样事物〕，用我能听懂的话。我读完后会告诉你想改哪一句。先给文字，不配图。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "materials",
    "requiresModel": true
  },
  {
    "designKey": "next-02",
    "number": 2,
    "track": "low",
    "module": "认识AI",
    "title": "帮校园通知找重点",
    "goals": [
      "认识“根据资料回答”",
      "提取三项消息",
      "把没有依据的内容找出来"
    ],
    "conceptQuestion": "AI整理的消息，怎样知道来自原通知？",
    "narration": "AI能整理给它的资料，但整理得顺不代表每条都来自原文。原文没写的事情，不能当成已经发生。让它指出依据，再回原文看，才能知道这句话能不能留下。",
    "diagramAndExperiment": "原通知与三条重点用同色连线；另有一条“现场送礼物”找不到连线。讲清“有依据、冲突、没说”后，学生给四条消息找出处。",
    "demonstrationAndGuide": "展示可点击回看原句的通知重点卡。老师粘贴课堂模拟通知，要求只整理时间、地点、物品；逐项比对。",
    "practiceAndUpgrade": "把这份长通知变成一张提醒卡。下面混着旧安排、最新安排和只给小讲解员的消息。请AI给“普通参观同学”整理一张提醒卡：何时集合、活动时间、去哪儿、带什么、是否收费报名、结束后去哪儿。再回原文核对改过的日期和地点。",
    "promptTemplate": "请读上面的游园会长通知，给普通参观同学整理一张简短的提醒卡。写清集合时间和地点、活动起止时间、参观地点、要带的物品、是否收费和报名、结束后的安排。旧安排不要写进去，小讲解员的专用安排也不要混进来。原文没确定的事就说还没确定。最后另列出日期、地点两处修改对应的原句，方便我核对。",
    "artifactAndChecks": "通知重点卡；①时间、地点、带的东西都能在原通知里找到原句；②原通知没确定的事写成“还没定”；③卡片里没有旧日期和小讲解员的安排。",
    "reusableLegacySources": [
      "earth-03",
      "earth-04"
    ],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      14
    ],
    "implementationStatus": "design-only",
    "subtitle": "LLM 长文本 · 从原文找依据",
    "id": "earth-v2-02",
    "introduction": {
      "title": "一条通知，大家问了好几遍",
      "background": "校园科技展的通知发来了。有同学问几点开始，有同学问去哪儿，还有人忘了要带什么。团团想把这些消息整理到一起。",
      "tuantuan": "能不能做张一眼就看明白的小卡片？",
      "diandian": "把原通知带上，我们一起找出大家需要的消息。",
      "mission": "把通知里的时间、地点和要带的东西做成重点卡。"
    },
    "entryRoute": "#lesson/earth-v2-02/intro",
    "contentKey": "notice-facts",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 2,
    "globalNumber": 2,
    "concept": {
      "question": "AI整理的消息，怎样知道来自原通知？",
      "narration": "AI能整理给它的资料，但整理得顺不代表每条都来自原文。原文没写的事情，不能当成已经发生。让它指出依据，再回原文看，才能知道这句话能不能留下。",
      "diagram": [
        "原通知",
        "回原文找依据",
        "整理重点卡"
      ],
      "experiment": {
        "nodes": [
          "原通知",
          "回原文找依据",
          "整理重点卡"
        ],
        "title": "原文：11月14日13:40–15:20，科学楼二楼科学教室；普通同学13:30在本班教室集合，带铅笔、本子和水杯。",
        "options": [
          {
            "label": "11月12日下午开始",
            "output": "原通知写明：草案里11月12日下午的安排已作废，现在定在11月14日13:40到15:20。",
            "why": "这条说法对的是已经作废的旧安排。"
          },
          {
            "label": "现场发纪念品",
            "output": "原通知说老师还没确定，还提醒别把“会送纪念品”写进通知。",
            "why": "没有确定的事，不能写成重点。"
          },
          {
            "label": "在操场集合",
            "output": "原通知写明：地点已改到科学楼二楼的科学教室，操场不再设展台。",
            "why": "这条说法与最新安排冲突。"
          }
        ]
      },
      "takeaway": [
        "这条说法对的是已经作废的旧安排。",
        "没有确定的事，不能写成重点。",
        "这条说法与最新安排冲突。"
      ]
    },
    "demonstration": {
      "component": "notice",
      "legacyMaterial": 3
    },
    "requiredCapabilities": [
      "text_from_sources"
    ],
    "uses": [],
    "kind": "text",
    "practiceType": "notice",
    "programMode": null,
    "sourceNumber": 3,
    "sourceId": "earth-03",
    "coverSrc": "./assets/brand/covers/course-03.jpg",
    "outcome": "通知重点卡",
    "checks": [
      "时间、地点、带的东西都能在原通知里找到原句",
      "原通知没确定的事写成“还没定”",
      "卡片里没有旧日期和小讲解员的安排"
    ],
    "summary": "认识“根据资料回答”；提取三项消息；把没有依据的内容找出来",
    "group": "认识AI",
    "type": "主题实践",
    "elective": false,
    "prompt": "请读上面的游园会长通知，给普通参观同学整理一张简短的提醒卡。写清集合时间和地点、活动起止时间、参观地点、要带的物品、是否收费和报名、结束后的安排。旧安排不要写进去，小讲解员的专用安排也不要混进来。原文没确定的事就说还没确定。最后另列出日期、地点两处修改对应的原句，方便我核对。",
    "standardPrompt": "请读上面的游园会长通知，给普通参观同学整理一张简短的提醒卡。写清集合时间和地点、活动起止时间、参观地点、要带的物品、是否收费和报名、结束后的安排。旧安排不要写进去，小讲解员的专用安排也不要混进来。原文没确定的事就说还没确定。最后另列出日期、地点两处修改对应的原句，方便我核对。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "materials",
    "requiresModel": true
  },
  {
    "designKey": "next-03",
    "number": 3,
    "track": "low",
    "module": "认识AI",
    "title": "看图制作失物招领卡",
    "goals": [
      "认识图像输入",
      "区分看到的特征与猜测",
      "把图片与准确文字组合"
    ],
    "conceptQuestion": "图片里能看到的事情和猜出来的事情有什么不同？",
    "narration": "能处理图片和文字的模型，可以根据画面回答问题。它需要辨认颜色、形状和物体，但也会看漏或认错。照片看不出是谁丢的、里面装了什么，就应该说明不知道。",
    "diagramAndExperiment": "“物品照片→辨认可见特征→文字描述”。用同一个水杯的清楚图与遮挡图，比较能确定的内容；学生把“蓝色杯身”和“某同学的杯子”分别放到观察或猜测区。",
    "demonstrationAndGuide": "使用没有个人信息的课堂物品图片。示范上传、询问可见特征、放大核对，删除关于失主的猜测。",
    "practiceAndUpgrade": "让失主一眼认出自己的水杯。给图中的水杯写一则可以贴在教室门口的招领启事。杯子已交给老师保管。先写清样子和到哪里认领，再请AI改成适合校园广播的一小段话，读一读哪种说法更顺口。",
    "promptTemplate": "请看水杯图，写一则能贴在教室门口的失物招领启事。水杯已经交给老师保管，请失主找老师认领。用两三句自然的话写清杯子的样子和认领办法，不猜是谁丢的，也不猜杯子里装了什么。",
    "artifactAndChecks": "图文招领卡；①图里看得见的特征都写上；②没看清的地方没有瞎猜；③写了去哪里、找谁认领。",
    "reusableLegacySources": [],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      10,
      11
    ],
    "implementationStatus": "design-only",
    "subtitle": "AI 识图 · 图片转文字",
    "id": "earth-v2-03",
    "introduction": {
      "title": "窗边多了一只蓝色水杯",
      "background": "放学后，团团发现窗边留着一只蓝色水杯。杯子上没有名字，怎么才能让失主认出它，又不把不知道的事写进去？",
      "tuantuan": "我给它拍了照片，想做一张招领卡。",
      "diandian": "我们可以请看图AI帮着描述，再把照片和文字放在一起。",
      "mission": "为这只水杯做一张图文招领卡。"
    },
    "entryRoute": "#lesson/earth-v2-03/intro",
    "contentKey": "lost-and-found",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 3,
    "globalNumber": 3,
    "concept": {
      "question": "图片里能看到的事情和猜出来的事情有什么不同？",
      "narration": "能处理图片和文字的模型，可以根据画面回答问题。它需要辨认颜色、形状和物体，但也会看漏或认错。照片看不出是谁丢的、里面装了什么，就应该说明不知道。",
      "diagram": [
        "物品图片",
        "辨认可见特征",
        "区分观察与猜测"
      ],
      "experiment": {
        "nodes": [
          "物品图片",
          "辨认可见特征",
          "区分观察与猜测"
        ],
        "title": "这张图能告诉我们什么？",
        "options": [
          {
            "label": "蓝色杯身",
            "output": "能在图里看到蓝色的杯身。",
            "why": "可以记录可见特征。"
          },
          {
            "label": "是小星丢的",
            "output": "照片没有给出失主信息。",
            "why": "物品外观不能证明属于谁。"
          },
          {
            "label": "杯子里有果汁",
            "output": "杯子不透明，里面看不见。",
            "why": "看不清就说明看不清。"
          }
        ]
      },
      "takeaway": [
        "可以记录可见特征。",
        "物品外观不能证明属于谁。",
        "看不清就说明看不清。"
      ]
    },
    "demonstration": {
      "component": "observation",
      "legacyMaterial": null
    },
    "requiredCapabilities": [
      "vision_to_text"
    ],
    "uses": [],
    "kind": "text",
    "practiceType": "observation",
    "programMode": null,
    "sourceId": null,
    "coverSrc": "./assets/brand/covers-v2/course-03.webp",
    "outcome": "图文招领卡",
    "checks": [
      "图里看得见的特征都写上",
      "没看清的地方没有瞎猜",
      "写了去哪里、找谁认领"
    ],
    "summary": "认识图像输入；区分看到的特征与猜测；把图片与准确文字组合",
    "group": "认识AI",
    "type": "主题实践",
    "elective": false,
    "prompt": "请看水杯图，写一则能贴在教室门口的失物招领启事。水杯已经交给老师保管，请失主找老师认领。用两三句自然的话写清杯子的样子和认领办法，不猜是谁丢的，也不猜杯子里装了什么。",
    "standardPrompt": "请看水杯图，写一则能贴在教室门口的失物招领启事。水杯已经交给老师保管，请失主找老师认领。用两三句自然的话写清杯子的样子和认领办法，不猜是谁丢的，也不猜杯子里装了什么。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "materials",
    "requiresModel": true
  },
  {
    "designKey": "next-04",
    "number": 4,
    "track": "low",
    "module": "认识AI",
    "title": "教AI认出三种树叶",
    "goals": [
      "认识示例与标签",
      "体验训练和测试",
      "发现样本单一会影响识别"
    ],
    "conceptQuestion": "教AI的示例和测试它的新图，为什么要分开？",
    "narration": "分类模型可以从一批带名称的示例中学习怎样区分图片。教过它的图叫训练示例，没见过的新图用来测试。只给一种角度或背景，它可能记住了不该记的线索。",
    "diagramAndExperiment": "“带标签的树叶图→训练→用新图测试”。训练框展开三张卡：数据是提供的示例，算法是学习与区分的方法，算力是执行计算的资源。实验保持方法与资源不变，先看每类都拍在不同颜色纸上的材料，再增加相同背景、不同方向的图片；比较同一组新图的识别变化。用颜色点示意分类时，标明这是教学简化模型，不把这个实验说成算力越大识别就一定越准。",
    "demonstrationAndGuide": "展示三类教师确认过的树叶分类器及失败例。老师示范添加标签、分开训练与测试材料、运行训练、提交新图。",
    "practiceAndUpgrade": "换个角度，还认得出吗？。教完三种树叶后，用两张没教过的新图考它。认错了，就补进不同角度或背景的例子，重新训练，再考一次。",
    "promptTemplate": "这里是我给三种树叶准备的示例〔材料说明〕。请帮我检查每类是否都有不同角度和背景，并指出哪些图应该留作测试，不要声称你已经替我完成训练。",
    "artifactAndChecks": "分类器和新图测试记录；①三类标签名对得上；②测试用的是没教过的新图；③错认的那张，说出了可能的原因。",
    "reusableLegacySources": [],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      12
    ],
    "implementationStatus": "design-only",
    "subtitle": "机器学习 · 图像分类",
    "id": "earth-v2-04",
    "introduction": {
      "title": "把校园里的叶子分分类",
      "background": "团团捡来几片落叶，有的像小扇子，有的像手掌，还有的圆圆长长。如果来了新叶子，电脑能帮忙分一分吗？",
      "tuantuan": "我想教电脑认出这三种叶子。",
      "diandian": "你来给图片分组，再拿新照片考考它。",
      "mission": "做一个能试着认出三种叶子的分类器。"
    },
    "entryRoute": "#lesson/earth-v2-04/intro",
    "contentKey": "leaf-classifier",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 4,
    "globalNumber": 4,
    "concept": {
      "question": "教AI的示例和测试它的新图，为什么要分开？",
      "narration": "分类模型可以从一批带名称的示例中学习怎样区分图片。教过它的图叫训练示例，没见过的新图用来测试。只给一种角度或背景，它可能记住了不该记的线索。",
      "diagram": [
        "带名称的示例",
        "训练小模型",
        "用新图测试"
      ],
      "experiment": {
        "nodes": [
          "带名称的示例",
          "训练小模型",
          "用新图测试"
        ],
        "title": "教学材料怎样影响分类？",
        "options": [
          {
            "label": "每类只给一个背景",
            "output": "同一类总在同色背景上，模型可能把背景当线索。",
            "why": "训练材料应包含不同背景与方向。"
          },
          {
            "label": "保留一组新图",
            "output": "新图不参与训练，训练后才拿来测试。",
            "why": "用教过的图考试，无法充分看出新图表现。"
          }
        ]
      },
      "takeaway": [
        "训练材料应包含不同背景与方向。",
        "用教过的图考试，无法充分看出新图表现。"
      ]
    },
    "demonstration": {
      "component": "classifier",
      "legacyMaterial": null
    },
    "requiredCapabilities": [
      "local_image_classifier"
    ],
    "uses": [],
    "kind": "text",
    "practiceType": "classifier",
    "programMode": null,
    "sourceId": null,
    "coverSrc": "./assets/brand/covers-v2/course-04.webp",
    "outcome": "分类器和新图测试记录",
    "checks": [
      "三类标签名对得上",
      "测试用的是没教过的新图",
      "错认的那张，说出了可能的原因"
    ],
    "summary": "认识示例与标签；体验训练和测试；发现样本单一会影响识别",
    "group": "认识AI",
    "type": "主题实践",
    "elective": false,
    "prompt": "这里是我给三种树叶准备的示例〔材料说明〕。请帮我检查每类是否都有不同角度和背景，并指出哪些图应该留作测试，不要声称你已经替我完成训练。",
    "standardPrompt": "这里是我给三种树叶准备的示例〔材料说明〕。请帮我检查每类是否都有不同角度和背景，并指出哪些图应该留作测试，不要声称你已经替我完成训练。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "本地训练",
    "capabilityMode": "local",
    "requiresModel": false
  },
  {
    "designKey": "next-05",
    "number": 5,
    "track": "low",
    "module": "学习、生活与声音",
    "title": "请AI做一个只给提示的学习搭子",
    "goals": [
      "给出学习背景",
      "要求先提示后作答",
      "自己完成并核对一道题"
    ],
    "conceptQuestion": "怎样让AI帮助自己思考，而不只是拿到答案？",
    "narration": "模型不知道你已经学会了什么，要由你说明。可以约定它先问问题、一次给一个提示；这种约定影响回答方式，不会让它自动拥有老师的全部判断。解题结论仍需核对。",
    "diagramAndExperiment": "比较“直接给答案”和“先问我卡在哪里”的两条对话路径。讲清提示的用途后，学生选择哪条提示帮助自己继续想，而不是只看哪段更长。",
    "demonstrationAndGuide": "使用老师提供且有答案的一道生活数学题。示范说明已学内容、请求一个提示、自己写下一步，再核对答案。",
    "practiceAndUpgrade": "100元班费，够不够买材料？。先读下面的题目。让点点每次只问一个问题，你算一步，再把自己的想法告诉它。最后再核对钱够不够。",
    "promptTemplate": "请根据上面的书签活动第二批题目陪我一步步想。这次有彩纸、彩笔、流苏三样材料，最后还要判断贴纸够不够。条件比上次多，我不知道从哪儿开始。请先问我一个能帮助开始的问题，等我回答后再继续。每次只走一步，先不要列出完整算式或最终答案。",
    "artifactAndChecks": "学习练习；①写下的是自己的解法；②AI的提示只说下一步，没给答案；③结论对过标准答案或问过老师。",
    "reusableLegacySources": [],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      15
    ],
    "implementationStatus": "design-only",
    "subtitle": "提示词 · 让AI只给提示",
    "id": "earth-v2-05",
    "introduction": {
      "title": "我想学会，不想只抄答案",
      "background": "团团做题时卡住了。AI很快给了答案，可合上答案，他还是不知道下一步该怎么想。这回，他想换一种问法。",
      "tuantuan": "能不能只给我一点提示？",
      "diandian": "可以试着把要求说清楚，给自己留一步思考。",
      "mission": "请AI给一个提示，再自己完成一道题。"
    },
    "entryRoute": "#lesson/earth-v2-05/intro",
    "contentKey": "study-hints",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 5,
    "globalNumber": 5,
    "concept": {
      "question": "怎样让AI帮助自己思考，而不只是拿到答案？",
      "narration": "模型不知道你已经学会了什么，要由你说明。可以约定它先问问题、一次给一个提示；这种约定影响回答方式，不会让它自动拥有老师的全部判断。解题结论仍需核对。",
      "diagram": [
        "题目条件",
        "只问一步",
        "自己算完"
      ],
      "experiment": {
        "nodes": [
          "题目条件",
          "只问一步",
          "自己算完"
        ],
        "title": "班费这道题：两种帮助方式",
        "options": [
          {
            "label": "直接要答案",
            "output": "够，还剩 4 元。",
            "why": "拿到结果，不代表已经会做。"
          },
          {
            "label": "先问我卡在哪里",
            "output": "你知道一共要做多少张书签吗？先算这一步。",
            "why": "一个提示帮助你自己迈出下一步。"
          }
        ]
      },
      "takeaway": [
        "拿到结果，不代表已经会做。",
        "一个提示帮助你自己迈出下一步。"
      ]
    },
    "demonstration": {
      "component": "hints",
      "legacyMaterial": null
    },
    "requiredCapabilities": [
      "text_generation"
    ],
    "uses": [],
    "kind": "text",
    "practiceType": "hints",
    "programMode": null,
    "sourceId": null,
    "coverSrc": "./assets/brand/covers-v2/course-05.webp",
    "outcome": "学习练习",
    "checks": [
      "写下的是自己的解法",
      "AI的提示只说下一步，没给答案",
      "结论对过标准答案或问过老师"
    ],
    "summary": "给出学习背景；要求先提示后作答；自己完成并核对一道题",
    "group": "学习、生活与声音",
    "type": "主题实践",
    "elective": false,
    "prompt": "请根据上面的书签活动第二批题目陪我一步步想。这次有彩纸、彩笔、流苏三样材料，最后还要判断贴纸够不够。条件比上次多，我不知道从哪儿开始。请先问我一个能帮助开始的问题，等我回答后再继续。每次只走一步，先不要列出完整算式或最终答案。",
    "standardPrompt": "请根据上面的书签活动第二批题目陪我一步步想。这次有彩纸、彩笔、流苏三样材料，最后还要判断贴纸够不够。条件比上次多，我不知道从哪儿开始。请先问我一个能帮助开始的问题，等我回答后再继续。每次只走一步，先不要列出完整算式或最终答案。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "materials",
    "requiresModel": true
  },
  {
    "designKey": "next-06",
    "number": 6,
    "track": "low",
    "module": "学习、生活与声音",
    "title": "安排一次校园参观",
    "goals": [
      "分清目标与限制",
      "提出能执行的顺序",
      "发现计划中的冲突"
    ],
    "conceptQuestion": "为什么看起来顺畅的计划，还可能做不到？",
    "narration": "AI能根据条件提出计划，但不会替你确认真实场馆是否开放。地点、开放顺序、休息和行动限制都应作为资料提供。文字顺畅的计划，也可能安排了同时发生的两件事。",
    "diagramAndExperiment": "“目标＋场地资料＋限制→候选计划→人工检查”。拖动三张地点卡；当两个项目冲突或用了未开放地点时，图上显示冲突原因，而非只提示“错了”。",
    "demonstrationAndGuide": "展示教师提供的虚构校园导览地图、开放安排与完成路线。示范先提供资料，再核对每个地点是否能去。",
    "practiceAndUpgrade": "带一位新朋友逛校园。给参观多加一个条件：新朋友走路容易累，花园要休息两次，最后仍回到图书馆。请AI重排路线，检查科学教室是不是开放后才去。",
    "promptTemplate": "请看上面的校园参观图，按题目安排路线：从图书馆出发，科学教室开放后再参观，中间到花园休息两次，最后回到图书馆。每一站写一行。最后另起一行写「需要老师确认：」，把你还不知道的开放时间、能不能走的路写进去，不要自己编。",
    "artifactAndChecks": "参观计划；①每一站都是校园图上的地点，没有自己加；②先去图书馆、中间绕花园、科学教室开放后才去；③最后一行写“需要老师确认：……”，没自己编时间。",
    "reusableLegacySources": [],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      11
    ],
    "implementationStatus": "design-only",
    "subtitle": "AI 规划 · 按条件排顺序",
    "id": "earth-v2-06",
    "introduction": {
      "title": "带新同学逛一逛校园",
      "background": "新同学想去图书馆和科学教室，也想在花园歇一歇。可是两个场地开放的先后不同，团团得想一条合适的参观路线。",
      "tuantuan": "我不想带大家走到门口才发现没开。",
      "diandian": "把地点和开放安排带上，我们来试着排一排。",
      "mission": "做一份走得通的校园参观计划。"
    },
    "entryRoute": "#lesson/earth-v2-06/intro",
    "contentKey": "campus-plan",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 6,
    "globalNumber": 6,
    "concept": {
      "question": "为什么看起来顺畅的计划，还可能做不到？",
      "narration": "AI能根据条件提出计划，但不会替你确认真实场馆是否开放。地点、开放顺序、休息和行动限制都应作为资料提供。文字顺畅的计划，也可能安排了同时发生的两件事。",
      "diagram": [
        "参观目标与条件",
        "安排先后顺序",
        "检查能否执行"
      ],
      "experiment": {
        "nodes": [
          "参观目标与条件",
          "安排先后顺序",
          "检查能否执行"
        ],
        "title": "图书馆先开放，科学室后开放，中间要休息。",
        "options": [
          {
            "label": "先图书馆，再休息，后科学室",
            "output": "顺序符合已提供的开放安排。",
            "why": "计划要能回到具体条件检查。"
          },
          {
            "label": "先科学室，同时去图书馆",
            "output": "科学室此时未开放，而且同一组不能同时在两处。",
            "why": "顺畅的文字也可能含有冲突。"
          }
        ]
      },
      "takeaway": [
        "计划要能回到具体条件检查。",
        "顺畅的文字也可能含有冲突。"
      ]
    },
    "demonstration": {
      "component": "plan",
      "legacyMaterial": null
    },
    "requiredCapabilities": [
      "text_planning"
    ],
    "uses": [],
    "kind": "text",
    "practiceType": "plan",
    "programMode": null,
    "sourceId": null,
    "coverSrc": "./assets/brand/covers-v2/course-06.webp",
    "outcome": "参观计划",
    "checks": [
      "每一站都是校园图上的地点，没有自己加",
      "先去图书馆、中间绕花园、科学教室开放后才去",
      "最后一行写“需要老师确认：……”，没自己编时间"
    ],
    "summary": "分清目标与限制；提出能执行的顺序；发现计划中的冲突",
    "group": "学习、生活与声音",
    "type": "主题实践",
    "elective": false,
    "prompt": "请看上面的校园参观图，按题目安排路线：从图书馆出发，科学教室开放后再参观，中间到花园休息两次，最后回到图书馆。每一站写一行。最后另起一行写「需要老师确认：」，把你还不知道的开放时间、能不能走的路写进去，不要自己编。",
    "standardPrompt": "请看上面的校园参观图，按题目安排路线：从图书馆出发，科学教室开放后再参观，中间到花园休息两次，最后回到图书馆。每一站写一行。最后另起一行写「需要老师确认：」，把你还不知道的开放时间、能不能走的路写进去，不要自己编。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "materials",
    "requiresModel": true
  },
  {
    "designKey": "next-07",
    "number": 7,
    "track": "low",
    "module": "学习、生活与声音",
    "title": "把口述变成校园广播",
    "goals": [
      "区分语音转文字与文字转语音",
      "校对识别稿",
      "生成能听清的广播"
    ],
    "conceptQuestion": "把声音变成文字和把文字读成声音，是一回事吗？",
    "narration": "语音识别把声音转成文字，语音合成把文字读成声音，它们是不同任务。识别可能听错同音词；合成也可能读错多音字。经过校对的稿子，才适合拿去播。",
    "diagramAndExperiment": "“说话录音→识别稿→人工校对→合成音频”。听一段含多音字的课堂录音，学生先核对文字，再比较两种朗读；不用模仿真实同学或老师的声音。",
    "demonstrationAndGuide": "展示可回听的录音、校对稿和广播。老师示范录入或上传、修改识别错误、选择通用合成音色、回听。",
    "practiceAndUpgrade": "给旧书交换会做一条广播。下面这段口述有改口，也有还没确定的事。把它录下来，请点点听写、整理，再做成同学们能听清楚的广播。",
    "promptTemplate": "请把上面旧书交换会的口述整理成一段适合校园广播的正文。写清最后确定的日期、活动起止时间、晴天和雨天的地点、要带的书和推荐纸条。省去口头语和已经改掉的安排，集合时间还没确定，不要补写。",
    "artifactAndChecks": "广播稿与音频；①稿子读起来像说话，不像背书；②时间、人名、数字都对过原文；③音频能放出来，听着不别扭。",
    "reusableLegacySources": [],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      11
    ],
    "implementationStatus": "design-only",
    "subtitle": "语音识别 · 说话变文字，文字变声音",
    "id": "earth-v2-07",
    "introduction": {
      "title": "广播站缺一位小播音员",
      "background": "校园广播站要播一条新消息。团团口头说得挺清楚，一写成稿子却漏了一句。他想先把话说下来，再做成大家能听见的广播。",
      "tuantuan": "我能先说，再请工具帮我整理吗？",
      "diandian": "试试看。准备好一段口述，我们把它变成广播稿和声音。",
      "mission": "把一段口述做成校对稿，再做成广播音频。"
    },
    "entryRoute": "#lesson/earth-v2-07/intro",
    "contentKey": "school-radio",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 7,
    "globalNumber": 7,
    "concept": {
      "question": "把声音变成文字和把文字读成声音，是一回事吗？",
      "narration": "语音识别把声音转成文字，语音合成把文字读成声音，它们是不同任务。识别可能听错同音词；合成也可能读错多音字。经过校对的稿子，才适合拿去播。",
      "diagram": [
        "声音",
        "识别成文字",
        "校对后合成声音"
      ],
      "experiment": {
        "nodes": [
          "声音",
          "识别成文字",
          "校对后合成声音"
        ],
        "title": "看清两次转换的方向",
        "options": [
          {
            "label": "声音 → 文字",
            "output": "语音识别：把说话内容转成文字稿。",
            "why": "同音词可能听错，要对照原录音。"
          },
          {
            "label": "文字 → 声音",
            "output": "语音合成：把已经校对的文字读出来。",
            "why": "播前还要回听，检查多音字。"
          }
        ]
      },
      "takeaway": [
        "同音词可能听错，要对照原录音。",
        "播前还要回听，检查多音字。"
      ]
    },
    "demonstration": {
      "component": "audio",
      "legacyMaterial": null
    },
    "requiredCapabilities": [
      "speech_recognition",
      "speech_synthesis"
    ],
    "uses": [],
    "kind": "text",
    "practiceType": "audio",
    "programMode": null,
    "sourceId": null,
    "coverSrc": "./assets/brand/covers-v2/course-07.webp",
    "outcome": "广播稿与音频",
    "checks": [
      "稿子读起来像说话，不像背书",
      "时间、人名、数字都对过原文",
      "音频能放出来，听着不别扭"
    ],
    "summary": "区分语音转文字与文字转语音；校对识别稿；生成能听清的广播",
    "group": "学习、生活与声音",
    "type": "主题实践",
    "elective": false,
    "prompt": "请把上面旧书交换会的口述整理成一段适合校园广播的正文。写清最后确定的日期、活动起止时间、晴天和雨天的地点、要带的书和推荐纸条。省去口头语和已经改掉的安排，集合时间还没确定，不要补写。",
    "standardPrompt": "请把上面旧书交换会的口述整理成一段适合校园广播的正文。写清最后确定的日期、活动起止时间、晴天和雨天的地点、要带的书和推荐纸条。省去口头语和已经改掉的安排，集合时间还没确定，不要补写。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "materials",
    "requiresModel": true
  },
  {
    "designKey": "next-08",
    "number": 8,
    "track": "low",
    "module": "学习、生活与声音",
    "title": "给校园广播做一段片头音乐",
    "goals": [
      "认识文字生成音乐",
      "描述节奏与情绪",
      "选择适合用途的音频"
    ],
    "conceptQuestion": "怎样描述一段适合广播使用的音乐？",
    "narration": "音乐生成工具能根据文字条件生成声音。描述“轻快、没有歌词、适合开场”，是在约束作品的用途；生成结果仍可能太吵、太长或不合适。声音听起来相似，也不能据此认定可以随意使用别人的作品。",
    "diagramAndExperiment": "“用途与声音条件→音乐生成→试听选择”。听两段来源明确的课堂片段，比较节奏、音量和是否抢过人声；把选择与广播用途联系起来。",
    "demonstrationAndGuide": "展示可单独播放的片头及接入广播后的效果。示范写要求、试听、调整乐器或节奏、另存音频。",
    "practiceAndUpgrade": "给广播换一种开场。把科技广播的片头改成睡前故事的片头。自己选乐器和感觉，生成后听一听：旁白进来时，音乐会不会太响？",
    "promptTemplate": "为〔广播主题〕生成一段〔目标长度〕的片头音乐，感觉〔轻快／安静等〕，使用〔希望听到的声音〕，不要歌词，不模仿指定歌手或现成歌曲，结尾方便接人声。",
    "artifactAndChecks": "片头音频与说明；①能放，长度够片头用；②音乐没盖住后面的人声；③写清用了哪个工具、素材从哪来。",
    "reusableLegacySources": [],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      11,
      14
    ],
    "implementationStatus": "design-only",
    "subtitle": "AI 音乐 · 文字生成音乐",
    "id": "earth-v2-08",
    "introduction": {
      "title": "给广播配一个好听的开场",
      "background": "广播稿准备好了，团团还想加一小段片头。有的音乐太吵，有的又像睡前曲，哪种才适合校园广播呢？",
      "tuantuan": "我想要轻快一点，又别盖住说话声。",
      "diandian": "把想要的感觉告诉音乐AI，再听听哪段合适。",
      "mission": "为校园广播挑选一段合适的片头音乐。"
    },
    "entryRoute": "#lesson/earth-v2-08/intro",
    "contentKey": "radio-music",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 8,
    "globalNumber": 8,
    "concept": {
      "question": "怎样描述一段适合广播使用的音乐？",
      "narration": "音乐生成工具能根据文字条件生成声音。描述“轻快、没有歌词、适合开场”，是在约束作品的用途；生成结果仍可能太吵、太长或不合适。声音听起来相似，也不能据此认定可以随意使用别人的作品。",
      "diagram": [
        "广播用途",
        "生成音乐",
        "试听作选择"
      ],
      "experiment": {
        "nodes": [
          "广播用途",
          "生成音乐",
          "试听作选择"
        ],
        "title": "片头音乐要怎样接人声？",
        "options": [
          {
            "label": "轻快、无歌词、留出结尾",
            "output": "开场有精神，结尾留出接广播的空间。",
            "why": "用途比“好听一点”更容易说清。"
          },
          {
            "label": "大声唱满全程",
            "output": "音乐和歌词可能盖过接下来的人声。",
            "why": "选择要符合用途，不是越热闹越好。"
          }
        ]
      },
      "takeaway": [
        "用途比“好听一点”更容易说清。",
        "选择要符合用途，不是越热闹越好。"
      ]
    },
    "demonstration": {
      "component": "music",
      "legacyMaterial": null
    },
    "requiredCapabilities": [
      "text_to_music"
    ],
    "uses": [],
    "kind": "text",
    "practiceType": "music",
    "programMode": null,
    "sourceId": null,
    "coverSrc": "./assets/brand/covers-v2/course-08.webp",
    "outcome": "片头音频与说明",
    "checks": [
      "能放，长度够片头用",
      "音乐没盖住后面的人声",
      "写清用了哪个工具、素材从哪来"
    ],
    "summary": "认识文字生成音乐；描述节奏与情绪；选择适合用途的音频",
    "group": "学习、生活与声音",
    "type": "主题实践",
    "elective": false,
    "prompt": "为〔广播主题〕生成一段〔目标长度〕的片头音乐，感觉〔轻快／安静等〕，使用〔希望听到的声音〕，不要歌词，不模仿指定歌手或现成歌曲，结尾方便接人声。",
    "standardPrompt": "为〔广播主题〕生成一段〔目标长度〕的片头音乐，感觉〔轻快／安静等〕，使用〔希望听到的声音〕，不要歌词，不模仿指定歌手或现成歌曲，结尾方便接人声。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "materials",
    "requiresModel": true
  },
  {
    "designKey": "next-09",
    "number": 9,
    "track": "low",
    "module": "图像表达",
    "title": "设计家乡城市冰箱贴",
    "goals": [
      "认识文生图",
      "描述物体、位置和外形",
      "比较要求与实际画面"
    ],
    "conceptQuestion": "怎样把想画的东西和位置说清楚？",
    "narration": "图像生成工具根据文字和参考条件生成画面，不是替我们从地图上拍一张照片。它可能漏掉景物、放错位置，也可能把字写错。重要景物要看图核对，城市名可以最后手动加。",
    "diagramAndExperiment": "“外形＋三个景物＋位置关系→生成图→逐项核对”。把三个景物拖入冰箱贴草图，再比较一张满足条件与一张漏项的教学样图。",
    "demonstrationAndGuide": "沿用已认可的城市冰箱贴画风。示范提供公共景物参考，先画不带文字的图，再排准确城市名。",
    "practiceAndUpgrade": "做一枚自己的家乡冰箱贴。换成你熟悉的城市，自己挑三处公共景物和一种外形。生成后逐一找景物，漏了一处就告诉AI补在哪里。",
    "promptTemplate": "帮我画一枚〔城市〕冰箱贴，外形像〔形状〕。里面有〔三处公共景物〕，分别放在〔位置〕，都要看清。使用〔画风〕，画面中不写文字，我会最后自己加城市名。",
    "artifactAndChecks": "冰箱贴设计图；①三处景物的位置和真实样子对得上；②上面的字没有错；③标出哪处是真实地标、哪处是想象的。",
    "reusableLegacySources": [
      "earth-05",
      "earth-06"
    ],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      11,
      14
    ],
    "implementationStatus": "design-only",
    "subtitle": "文生图 · 构图与地标",
    "id": "earth-v2-09",
    "introduction": {
      "title": "把家乡装进一枚冰箱贴",
      "background": "新同学问：“你的家乡有什么好玩的地方？”团团一下想起好几处景物。他想把它们放进一枚小小冰箱贴，送给远方的朋友。",
      "tuantuan": "我想让别人一看就想去我的家乡。",
      "diandian": "选出最想介绍的三处景物，我们把它们画到一起。",
      "mission": "设计一枚有三处家乡景物的城市冰箱贴。"
    },
    "entryRoute": "#lesson/earth-v2-09/intro",
    "contentKey": "city-magnet",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 9,
    "globalNumber": 9,
    "concept": {
      "question": "怎样把想画的东西和位置说清楚？",
      "narration": "图像生成工具根据文字和参考条件生成画面，不是替我们从地图上拍一张照片。它可能漏掉景物、放错位置，也可能把字写错。重要景物要看图核对，城市名可以最后手动加。",
      "diagram": [
        "外形与景物",
        "按条件生成图",
        "找齐后加字"
      ],
      "experiment": {
        "nodes": [
          "外形与景物",
          "按条件生成图",
          "找齐后加字"
        ],
        "title": "三个景物都要看得清",
        "options": [
          {
            "label": "只说“漂亮一点”",
            "output": "没有说明城市、景物和位置。",
            "why": "美感词不能替代具体内容。"
          },
          {
            "label": "云朵形＋三处景物＋位置",
            "output": "左边莲花山，中间市民中心，右边海边栈道。",
            "why": "画好后逐个找，城市名最后另加。"
          }
        ]
      },
      "takeaway": [
        "美感词不能替代具体内容。",
        "画好后逐个找，城市名最后另加。"
      ]
    },
    "demonstration": {
      "component": "image",
      "legacyMaterial": 5
    },
    "requiredCapabilities": [
      "image_generation"
    ],
    "uses": [],
    "kind": "image",
    "practiceType": "image",
    "programMode": null,
    "sourceNumber": 5,
    "sourceId": "earth-05",
    "coverSrc": "./assets/brand/covers/course-05.jpg",
    "outcome": "冰箱贴设计图",
    "checks": [
      "三处景物的位置和真实样子对得上",
      "上面的字没有错",
      "标出哪处是真实地标、哪处是想象的"
    ],
    "summary": "认识文生图；描述物体、位置和外形；比较要求与实际画面",
    "group": "图像表达",
    "type": "主题实践",
    "elective": false,
    "prompt": "帮我画一枚〔城市〕冰箱贴，外形像〔形状〕。里面有〔三处公共景物〕，分别放在〔位置〕，都要看清。使用〔画风〕，画面中不写文字，我会最后自己加城市名。",
    "standardPrompt": "帮我画一枚〔城市〕冰箱贴，外形像〔形状〕。里面有〔三处公共景物〕，分别放在〔位置〕，都要看清。使用〔画风〕，画面中不写文字，我会最后自己加城市名。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "materials",
    "requiresModel": true
  },
  {
    "designKey": "next-10",
    "number": 10,
    "track": "low",
    "module": "图像表达",
    "title": "把《春晓》画成四格绘本",
    "goals": [
      "理解分镜",
      "把四句诗变成有顺序的画面",
      "保持角色与时间关系"
    ],
    "conceptQuestion": "四幅画怎样讲清清晨和昨夜的不同？",
    "narration": "分镜把要表达的内容分成几幅画，每格承担不同信息。《春晓》从清晨写到对昨夜风雨的回想，再想到落花；第三格是回忆，不能让人误以为清晨正在发生同一场风雨。参考图帮助保持角色，但仍要检查。",
    "diagramAndExperiment": "显示“醒来—闻鸟—回想昨夜—看落花”的画格与时间线。讲解之后，拖动四格排序，并给第三格加回忆提示。",
    "demonstrationAndGuide": "沿用四幅独立《春晓》插画和真实缩略图。示范确定同一个蓝衣小诗人，每次只制作当前一格，最后加入准确原诗。",
    "practiceAndUpgrade": "给第三格画出“昨夜”。前两格画清晨，第三格画主人公想起昨夜风雨。自己决定用小窗、颜色或画面边框提示回忆，放在一起看看能不能读懂。",
    "promptTemplate": "这是《春晓》的第〔几〕格，对应“〔原诗句〕”。只画〔这个画格的动作与景物〕。人物沿用〔参考角色〕，画风保持一致。〔若为第三格，说明这是回忆昨夜风雨〕。只生成这一幅画，不拼四格，不写诗句。",
    "artifactAndChecks": "四格绘本；①四句诗各有一格；②团团的样子四格一致；③第三格看得出是回忆，不是清晨。",
    "reusableLegacySources": [
      "earth-07",
      "earth-08"
    ],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      11,
      15
    ],
    "implementationStatus": "design-only",
    "subtitle": "文生图 · 连续四格画面",
    "id": "earth-v2-10",
    "introduction": {
      "title": "让《春晓》变成能翻看的画",
      "background": "读到“春眠不觉晓”，团团想起清晨的窗户和鸟叫。诗里还有昨夜的风雨，这些画面怎样放进一本小绘本呢？",
      "tuantuan": "我想一边读诗，一边看见诗里的故事。",
      "diandian": "我们把四句诗分成四格，想好每格发生什么。",
      "mission": "把《春晓》做成有先后顺序的四格绘本。"
    },
    "entryRoute": "#lesson/earth-v2-10/intro",
    "contentKey": "spring-storyboard",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 10,
    "globalNumber": 10,
    "concept": {
      "question": "四幅画怎样讲清清晨和昨夜的不同？",
      "narration": "分镜把要表达的内容分成几幅画，每格承担不同信息。《春晓》从清晨写到对昨夜风雨的回想，再想到落花；第三格是回忆，不能让人误以为清晨正在发生同一场风雨。参考图帮助保持角色，但仍要检查。",
      "diagram": [
        "四句诗",
        "四个画格与时间",
        "连起来读"
      ],
      "experiment": {
        "nodes": [
          "四句诗",
          "四个画格与时间",
          "连起来读"
        ],
        "title": "第三格是回忆昨夜",
        "options": [
          {
            "label": "把第三格当清晨下雨",
            "output": "前后清晨画面和突然的风雨难以衔接。",
            "why": "需要说明时间变到了昨夜的回忆。"
          },
          {
            "label": "给第三格回忆边框",
            "output": "醒来 → 听鸟 → 想起昨夜 → 看落花。",
            "why": "画格有顺序，也有时间关系。"
          }
        ]
      },
      "takeaway": [
        "需要说明时间变到了昨夜的回忆。",
        "画格有顺序，也有时间关系。"
      ]
    },
    "demonstration": {
      "component": "image",
      "legacyMaterial": 8
    },
    "requiredCapabilities": [
      "image_generation"
    ],
    "uses": [],
    "kind": "image",
    "practiceType": "image",
    "programMode": null,
    "sourceNumber": 8,
    "sourceId": "earth-08",
    "coverSrc": "./assets/brand/covers/course-08.jpg",
    "outcome": "四格绘本",
    "checks": [
      "四句诗各有一格",
      "团团的样子四格一致",
      "第三格看得出是回忆，不是清晨"
    ],
    "summary": "理解分镜；把四句诗变成有顺序的画面；保持角色与时间关系",
    "group": "图像表达",
    "type": "主题实践",
    "elective": false,
    "prompt": "这是《春晓》的第〔几〕格，对应“〔原诗句〕”。只画〔这个画格的动作与景物〕。人物沿用〔参考角色〕，画风保持一致。〔若为第三格，说明这是回忆昨夜风雨〕。只生成这一幅画，不拼四格，不写诗句。",
    "standardPrompt": "这是《春晓》的第〔几〕格，对应“〔原诗句〕”。只画〔这个画格的动作与景物〕。人物沿用〔参考角色〕，画风保持一致。〔若为第三格，说明这是回忆昨夜风雨〕。只生成这一幅画，不拼四格，不写诗句。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "materials",
    "requiresModel": true
  },
  {
    "designKey": "next-11",
    "number": 11,
    "track": "low",
    "module": "图像表达",
    "title": "给团团做四种表情",
    "goals": [
      "认识参考图的作用",
      "分清固定特征与可变动作",
      "做出可辨认的情绪"
    ],
    "conceptQuestion": "怎样改变表情，还能看出是同一个团团？",
    "narration": "参考图用来告诉工具“这个角色是谁”。制作表情时，要变的是脸和动作，需要保留的是团团的发型、橙色上衣与蓝色背带裤。给了参考也不保证完全相同，要把图放在一起比较。",
    "diagramAndExperiment": "角色卡分为“保留”和“改变”两栏；把衣服、发型、笑脸、抬手等特征放入对应栏，再指出一张错误变装图的问题。",
    "demonstrationAndGuide": "四张可独立放大的表情。示范上传团团参考，只改变开心、困惑、自豪、困倦之一，不同时增加多个新设定。",
    "practiceAndUpgrade": "给团团加一个小动作。四种心情由你挑。除了脸上的表情，每种再配一个手部动作；请AI保留团团的发型和衣服，检查四张还是不是同一个人。",
    "promptTemplate": "参考这张团团图片，保留黑色短发、橙色上衣、蓝色背带裤，画出〔心情〕的表情和〔身体动作〕。背景简单，不加入其他角色，不在图里写字。",
    "artifactAndChecks": "四张表情贴纸；①四种情绪一眼分得开；②点点的天线和爱心没变样；③说得出哪样保留了、哪样改了。",
    "reusableLegacySources": [
      "earth-09"
    ],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      14
    ],
    "implementationStatus": "design-only",
    "subtitle": "文生图 · 角色保持一致",
    "id": "earth-v2-11",
    "introduction": {
      "title": "团团想有自己的表情贴纸",
      "background": "同学们聊天时爱发表情。团团也想做一组自己的贴纸：开心、惊讶、生气、难过，但每张都得让人认出是他。",
      "tuantuan": "表情换了，可别把我也换了呀。",
      "diandian": "带上你的参考图，试着只改表情和动作。",
      "mission": "给同一个团团设计四种表情贴纸。"
    },
    "entryRoute": "#lesson/earth-v2-11/intro",
    "contentKey": "tuantuan-stickers",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 11,
    "globalNumber": 11,
    "concept": {
      "question": "怎样改变表情，还能看出是同一个团团？",
      "narration": "参考图用来告诉工具“这个角色是谁”。制作表情时，要变的是脸和动作，需要保留的是团团的发型、橙色上衣与蓝色背带裤。给了参考也不保证完全相同，要把图放在一起比较。",
      "diagram": [
        "角色参考图",
        "保留与改变",
        "对比一组图"
      ],
      "experiment": {
        "nodes": [
          "角色参考图",
          "保留与改变",
          "对比一组图"
        ],
        "title": "这次只改变心情",
        "options": [
          {
            "label": "改变表情和动作",
            "output": "发型、橙色上衣、蓝色背带裤保持。",
            "why": "变化项与固定项要分开说。"
          },
          {
            "label": "顺便换发型和衣服",
            "output": "可能看不出还是同一个团团。",
            "why": "参考不是保证，仍要把四张放在一起看。"
          }
        ]
      },
      "takeaway": [
        "变化项与固定项要分开说。",
        "参考不是保证，仍要把四张放在一起看。"
      ]
    },
    "demonstration": {
      "component": "image",
      "legacyMaterial": 9
    },
    "requiredCapabilities": [
      "image_generation"
    ],
    "uses": [],
    "kind": "image",
    "practiceType": "image",
    "programMode": null,
    "sourceNumber": 9,
    "sourceId": "earth-09",
    "coverSrc": "./assets/brand/covers/course-09.jpg",
    "outcome": "四张表情贴纸",
    "checks": [
      "四种情绪一眼分得开",
      "点点的天线和爱心没变样",
      "说得出哪样保留了、哪样改了"
    ],
    "summary": "认识参考图的作用；分清固定特征与可变动作；做出可辨认的情绪",
    "group": "图像表达",
    "type": "主题实践",
    "elective": false,
    "prompt": "参考这张团团图片，保留黑色短发、橙色上衣、蓝色背带裤，画出〔心情〕的表情和〔身体动作〕。背景简单，不加入其他角色，不在图里写字。",
    "standardPrompt": "参考这张团团图片，保留黑色短发、橙色上衣、蓝色背带裤，画出〔心情〕的表情和〔身体动作〕。背景简单，不加入其他角色，不在图里写字。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "materials",
    "requiresModel": true
  },
  {
    "designKey": "next-12",
    "number": 12,
    "track": "low",
    "module": "图像表达",
    "title": "给环保小发明做一张海报",
    "goals": [
      "从使用需要提出设计",
      "区分概念图与真实产品",
      "让图与文字各负其责"
    ],
    "conceptQuestion": "AI画出了发明，就代表发明已经实现了吗？",
    "narration": "AI能帮忙画出节水提醒装置的样子，但画出来不代表已经制造成功。海报要说清帮助谁、解决什么问题、放在哪里、怎样提醒。图片展示外观和关键位置，短文字解释用途，不能编造节水数据。",
    "diagramAndExperiment": "“真实需要→装置功能→放在哪里→怎样提醒”。比较一张只有漂亮装饰的海报和一张能看清感应孔、提示灯位置的海报，找出后者为何更容易理解。",
    "demonstrationAndGuide": "用水池上方的节水提醒牌作概念设计示例。示范把装置位置、感应孔和提示灯画清，再手动加入标题与用途说明。",
    "practiceAndUpgrade": "让海报回答一个实际问题。选教室里的一种浪费现象，想一个小发明。海报要让同学看懂它放在哪里、怎么提醒；看不懂的地方，再请AI补画。",
    "promptTemplate": "我想帮助〔洗手后忘记关水龙头的人〕解决〔水一直滴、浪费水〕。请把〔节水提醒牌〕画成一张概念设计海报：装在〔洗手池上方〕，用〔亮灯和一句短提示〕提醒关水。画面要看清装置位置和提醒灯，顶部和说明区留白，画面里不出现任何文字、字母、数字或标签。不要写已经量产或节水效果数据；标题和用途说明由我最后自己排上去。",
    "artifactAndChecks": "节水海报；①画里看得到装置装在哪、提醒什么；②你自己排上去的标题和装置对得上，图里没有乱码文字；③角落写明“概念设计，还没做出来”。",
    "reusableLegacySources": [
      "earth-10"
    ],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      14
    ],
    "implementationStatus": "design-only",
    "subtitle": "文生图 · 海报版式与留白",
    "id": "earth-v2-12",
    "introduction": {
      "title": "水龙头又没关紧",
      "background": "洗手池的水一滴一滴往下落。团团想做个提醒大家节水的小发明，可光靠说，别人有点听不明白他的点子。",
      "tuantuan": "我想把这个办法画出来给大家看。",
      "diandian": "请AI帮你画一张设计图，再配上自己的介绍。",
      "mission": "为一个校园环保小发明设计介绍海报。"
    },
    "entryRoute": "#lesson/earth-v2-12/intro",
    "contentKey": "invention-poster",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 12,
    "globalNumber": 12,
    "concept": {
      "question": "AI画出了发明，就代表发明已经实现了吗？",
      "narration": "AI能帮忙画出节水提醒装置的样子，但画出来不代表已经制造成功。海报要说清帮助谁、解决什么问题、放在哪里、怎样提醒。图片展示外观和关键位置，短文字解释用途，不能编造节水数据。",
      "diagram": [
        "真实需要",
        "发明功能与外观",
        "解释怎样使用"
      ],
      "experiment": {
        "nodes": [
          "真实需要",
          "发明功能与外观",
          "解释怎样使用"
        ],
        "title": "概念图和真正做出来有什么区别？",
        "options": [
          {
            "label": "画了会节水的背包",
            "output": "这是一张想象设计图，还没验证实际效果。",
            "why": "图像表达想法，不能证明产品已经实现。"
          },
          {
            "label": "编一条节水90%的数据",
            "output": "没有测量依据，不能写成真实效果。",
            "why": "说明用途，未验证的部分要说清。"
          }
        ]
      },
      "takeaway": [
        "图像表达想法，不能证明产品已经实现。",
        "说明用途，未验证的部分要说清。"
      ]
    },
    "demonstration": {
      "component": "image",
      "legacyMaterial": 10
    },
    "requiredCapabilities": [
      "image_generation"
    ],
    "uses": [],
    "kind": "image",
    "practiceType": "image",
    "programMode": null,
    "sourceNumber": 10,
    "sourceId": "earth-10",
    "coverSrc": "./assets/brand/covers-v2/course-12.webp",
    "outcome": "节水海报",
    "checks": [
      "画里看得到装置装在哪、提醒什么",
      "你自己排上去的标题和装置对得上，图里没有乱码文字",
      "角落写明“概念设计，还没做出来”"
    ],
    "summary": "从使用需要提出设计；区分概念图与真实产品；让图与文字各负其责",
    "group": "图像表达",
    "type": "主题实践",
    "elective": false,
    "prompt": "我想帮助〔洗手后忘记关水龙头的人〕解决〔水一直滴、浪费水〕。请把〔节水提醒牌〕画成一张概念设计海报：装在〔洗手池上方〕，用〔亮灯和一句短提示〕提醒关水。画面要看清装置位置和提醒灯，顶部和说明区留白，画面里不出现任何文字、字母、数字或标签。不要写已经量产或节水效果数据；标题和用途说明由我最后自己排上去。",
    "standardPrompt": "我想帮助〔洗手后忘记关水龙头的人〕解决〔水一直滴、浪费水〕。请把〔节水提醒牌〕画成一张概念设计海报：装在〔洗手池上方〕，用〔亮灯和一句短提示〕提醒关水。画面要看清装置位置和提醒灯，顶部和说明区留白，画面里不出现任何文字、字母、数字或标签。不要写已经量产或节水效果数据；标题和用途说明由我最后自己排上去。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "materials",
    "requiresModel": true
  },
  {
    "designKey": "next-13",
    "number": 13,
    "track": "low",
    "module": "交互作品",
    "title": "做一个班级活动转盘",
    "goals": [
      "区分AI生成程序与程序执行规则",
      "说明随机选择",
      "实际核对结果"
    ],
    "conceptQuestion": "是AI在每次决定转盘结果，还是程序按规则运行？",
    "narration": "AI可以根据要求帮我们写程序；转盘做好以后，是程序按规则运行，不是每转一次都由AI重新作决定。随机允许连续抽到同一项，几次结果不平均，也不能直接说明程序坏了。",
    "diagramAndExperiment": "并排显示“要求→AI生成程序”和“点击→程序转动→停止结果”。用六张选项卡演示允许重复的独立选择，固定指针与结果文字连线。",
    "demonstrationAndGuide": "沿用完整转盘。示范输入六个课堂活动，开始、停止、核对，再用文字要求修改一项内容。",
    "practiceAndUpgrade": "让转盘替你选午休活动。自己写六项适合教室的活动，要求转盘抽过的活动先不再出现，并加“重新开始一轮”。转到一轮结束，检查能不能重新玩。",
    "promptTemplate": "做一个六格班级活动转盘，选项是〔六项活动〕。固定指针，点开始后转动并停下，结果文字与指针所在扇区一致。每次允许重复选择，能再次转动。给我能试玩的预览，修改通过文字提出。",
    "artifactAndChecks": "可运行转盘；①六个选项是自己定的；②停在哪格就显示哪格；③说得清哪段是AI写的、哪段是程序在跑。",
    "reusableLegacySources": [
      "earth-13"
    ],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      18
    ],
    "implementationStatus": "design-only",
    "subtitle": "代码生成 · 随机与判断",
    "id": "earth-v2-13",
    "introduction": {
      "title": "课间活动，今天玩什么？",
      "background": "同学们想一起活动，有人想跳绳，有人想猜谜。大家选来选去，团团忽然想到：能不能做个真的会转的活动转盘？",
      "tuantuan": "按一下按钮，帮大家选一个活动吧！",
      "diandian": "把活动和转盘规则说出来，试着请AI做个能用的小程序。",
      "mission": "做一个能转动、会显示结果的班级活动转盘。"
    },
    "entryRoute": "#lesson/earth-v2-13/intro",
    "contentKey": "activity-wheel",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 13,
    "globalNumber": 13,
    "concept": {
      "question": "是AI在每次决定转盘结果，还是程序按规则运行？",
      "narration": "AI可以根据要求帮我们写程序；转盘做好以后，是程序按规则运行，不是每转一次都由AI重新作决定。随机允许连续抽到同一项，几次结果不平均，也不能直接说明程序坏了。",
      "diagram": [
        "自然语言要求",
        "AI制作程序",
        "程序按规则运行"
      ],
      "experiment": {
        "nodes": [
          "自然语言要求",
          "AI制作程序",
          "程序按规则运行"
        ],
        "title": "每转一次，还需要AI重新决定吗？",
        "options": [
          {
            "label": "制作阶段",
            "output": "AI帮助把要求写成程序。",
            "why": "这一步使用生成能力。"
          },
          {
            "label": "转动阶段",
            "output": "点击后，程序按规则随机选项并显示结果。",
            "why": "连续选中同一项也可能正常。"
          }
        ]
      },
      "takeaway": [
        "这一步使用生成能力。",
        "连续选中同一项也可能正常。"
      ]
    },
    "demonstration": {
      "component": "wheel",
      "legacyMaterial": 13
    },
    "requiredCapabilities": [
      "code_generation",
      "local_program_preview"
    ],
    "uses": [],
    "kind": "program",
    "practiceType": "program",
    "programMode": "wheel",
    "sourceNumber": 13,
    "sourceId": "earth-13",
    "coverSrc": "./assets/brand/covers/course-13.jpg",
    "outcome": "可运行转盘",
    "checks": [
      "六个选项是自己定的",
      "停在哪格就显示哪格",
      "说得清哪段是AI写的、哪段是程序在跑"
    ],
    "summary": "区分AI生成程序与程序执行规则；说明随机选择；实际核对结果",
    "group": "交互作品",
    "type": "主题实践",
    "elective": false,
    "prompt": "做一个六格班级活动转盘，选项是〔六项活动〕。固定指针，点开始后转动并停下，结果文字与指针所在扇区一致。每次允许重复选择，能再次转动。给我能试玩的预览，修改通过文字提出。",
    "standardPrompt": "做一个六格班级活动转盘，选项是〔六项活动〕。固定指针，点开始后转动并停下，结果文字与指针所在扇区一致。每次允许重复选择，能再次转动。给我能试玩的预览，修改通过文字提出。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "local",
    "requiresModel": false
  },
  {
    "designKey": "next-14",
    "number": 14,
    "track": "low",
    "module": "交互作品",
    "title": "做一张能操作的分数图卡",
    "goals": [
      "把学习要求说成可交互规则",
      "用图核对数学表达",
      "检查边界情况"
    ],
    "conceptQuestion": "互动图卡能动，就代表数学内容正确吗？",
    "narration": "AI能把文字要求变成互动学习工具，但程序能动不代表数学一定正确。分数图中的整体要一样大，各份要等分；比较时需要对照具体例子，而不是只看颜色面积好不好看。",
    "diagramAndExperiment": "“规则说明→AI做图卡→操作→用已知例子验证”。先展示同样大的纸条，比较二分之一与四分之二，再看一个没有等分的反例。",
    "demonstrationAndGuide": "展示可选分母、点击涂色、显示分数的图卡。老师示范要求两条纸条整体相同，再用1/2与2/4、1/4与3/4核对。",
    "practiceAndUpgrade": "做一张能比较大小的分数卡。请AI再加一张分成8份的图。点出1/2、2/4和4/8，检查涂色是否同样大，再试一组不一样大的分数。",
    "promptTemplate": "做一张分数互动图卡，有两条同样长的纸条。每条可选择等分成2、4或8份，点击小格涂色，显示涂了几份和对应分数。可以清空；比较时保持整体一样大。请给能操作的预览，我会用1/2和2/4等例子检查。",
    "artifactAndChecks": "互动分数图卡；①整体和分格画对；②涂色的块数等于分子；③点两下能看出相等或不等。",
    "reusableLegacySources": [],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      15
    ],
    "implementationStatus": "design-only",
    "subtitle": "代码生成 · 交互与分数",
    "id": "earth-v2-14",
    "introduction": {
      "title": "把分数做成能动的图",
      "background": "团团把一张纸分成两份，又把另一张纸分成四份。他想让同学自己点一点、涂一涂，看看不同分数到底有多少。",
      "tuantuan": "如果图能跟着选择变化，就好懂了。",
      "diandian": "我们可以请AI帮忙，把纸条做成一张互动图卡。",
      "mission": "做一张可以等分、涂色和比较的分数图卡。"
    },
    "entryRoute": "#lesson/earth-v2-14/intro",
    "contentKey": "fraction-cards",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 14,
    "globalNumber": 14,
    "concept": {
      "question": "互动图卡能动，就代表数学内容正确吗？",
      "narration": "AI能把文字要求变成互动学习工具，但程序能动不代表数学一定正确。分数图中的整体要一样大，各份要等分；比较时需要对照具体例子，而不是只看颜色面积好不好看。",
      "diagram": [
        "数学规则",
        "生成互动图卡",
        "用已知例子核对"
      ],
      "experiment": {
        "nodes": [
          "数学规则",
          "生成互动图卡",
          "用已知例子核对"
        ],
        "title": "同样大的整体，等分后再比较",
        "options": [
          {
            "label": "1/2与2/4",
            "output": "两条同样长的纸条，涂色面积相等。",
            "why": "份数不同，表示的量可以相同。"
          },
          {
            "label": "把整体换成两倍长",
            "output": "相同的分数不代表两张不同大小纸条的涂色长度相同。",
            "why": "比较前，先看整体是不是一样大。"
          }
        ]
      },
      "takeaway": [
        "份数不同，表示的量可以相同。",
        "比较前，先看整体是不是一样大。"
      ]
    },
    "demonstration": {
      "component": "fractions",
      "legacyMaterial": null
    },
    "requiredCapabilities": [
      "code_generation",
      "local_program_preview"
    ],
    "uses": [],
    "kind": "program",
    "practiceType": "program",
    "programMode": "fractions",
    "sourceId": null,
    "coverSrc": "./assets/brand/covers-v2/course-14.webp",
    "outcome": "互动分数图卡",
    "checks": [
      "整体和分格画对",
      "涂色的块数等于分子",
      "点两下能看出相等或不等"
    ],
    "summary": "把学习要求说成可交互规则；用图核对数学表达；检查边界情况",
    "group": "交互作品",
    "type": "主题实践",
    "elective": false,
    "prompt": "做一张分数互动图卡，有两条同样长的纸条。每条可选择等分成2、4或8份，点击小格涂色，显示涂了几份和对应分数。可以清空；比较时保持整体一样大。请给能操作的预览，我会用1/2和2/4等例子检查。",
    "standardPrompt": "做一张分数互动图卡，有两条同样长的纸条。每条可选择等分成2、4或8份，点击小格涂色，显示涂了几份和对应分数。可以清空；比较时保持整体一样大。请给能操作的预览，我会用1/2和2/4等例子检查。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "local",
    "requiresModel": false
  },
  {
    "designKey": "next-15",
    "number": 15,
    "track": "low",
    "module": "交互作品",
    "title": "做一个班级任务小管家",
    "goals": [
      "认识程序状态",
      "描述操作后的变化",
      "验证保存与恢复"
    ],
    "conceptQuestion": "勾选完成后，任务的什么发生了变化？",
    "narration": "任务清单需要记住“做什么、有没有完成”。点击勾选会改变这一项的状态；刷新后是否还在，要看程序有没有保存。它是按规则管理信息的工具，不代表它会替人判断任务真的做完了。",
    "diagramAndExperiment": "一张任务卡在“待完成→已完成→恢复待完成”间变化；另显示“当前页面状态”和“本设备保存”两个位置。学生先解释勾选，再观察刷新。",
    "demonstrationAndGuide": "能添加、改名、勾选、筛选和恢复的清单。老师示范提出操作要求，关闭再打开检查记录。",
    "practiceAndUpgrade": "给小管家加一项本领。让AI给任务加“今天要做”和“以后再做”两组。自己加几条任务，勾选、误删再撤销，重新打开看看有没有保存。",
    "promptTemplate": "做一个班级任务小管家：最上面一个输入框提示“写一条新任务”，旁边是“添加”按钮；点“添加”，任务要真的出现在下面的清单里，空着点要提示先写任务。每条任务前面有勾选框，勾上就变成完成的样子（变灰、划掉），再点一下能恢复；点任务名字可以直接改字；每条后面有“删除”，点了先在页面里问“要删掉这条吗”，给“确认删除”和“取消”两个按钮，删错了还能“撤销”。顶部一直显示“还剩几项没完成”，并且能切换看全部或只看没完成的。不需要账号，不需要联网，不要用弹窗，把清单保存在这台设备上，刷新后还在；如果这台设备不让存，程序也要照常能用，不要报错停下。",
    "artifactAndChecks": "任务小管家；①加、改、删互不影响；②剩下几条、数字和筛选都对；③关掉再打开，保存的作品还在，打开还能接着加任务。",
    "reusableLegacySources": [],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      18
    ],
    "implementationStatus": "design-only",
    "subtitle": "代码生成 · 把数据存下来",
    "id": "earth-v2-15",
    "introduction": {
      "title": "值日任务别再漏掉了",
      "background": "图书角要整理，花盆要浇水，放学还要收书包。团团把事情记在小纸条上，纸条却总找不到。他想做一个自己的任务小管家。",
      "tuantuan": "做完一件就打个勾，下次打开还能看见。",
      "diandian": "把你想记录的事情说清楚，请AI帮你做出来。",
      "mission": "做一个能打勾、能保存的班级任务小管家。"
    },
    "entryRoute": "#lesson/earth-v2-15/intro",
    "contentKey": "task-organiser",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 15,
    "globalNumber": 15,
    "concept": {
      "question": "勾选完成后，任务的什么发生了变化？",
      "narration": "任务清单需要记住“做什么、有没有完成”。点击勾选会改变这一项的状态；刷新后是否还在，要看程序有没有保存。它是按规则管理信息的工具，不代表它会替人判断任务真的做完了。",
      "diagram": [
        "待完成任务",
        "改变状态并保存",
        "重新打开检查"
      ],
      "experiment": {
        "nodes": [
          "待完成任务",
          "改变状态并保存",
          "重新打开检查"
        ],
        "title": "打勾以后，哪里变了？",
        "options": [
          {
            "label": "勾选完成",
            "output": "这一项从待完成变为已完成，剩余数量减一。",
            "why": "状态变化不代表程序替你做完了任务。"
          },
          {
            "label": "刷新页面",
            "output": "只有保存过的信息才能恢复。",
            "why": "当前页面和已保存记录需要区分。"
          }
        ]
      },
      "takeaway": [
        "状态变化不代表程序替你做完了任务。",
        "当前页面和已保存记录需要区分。"
      ]
    },
    "demonstration": {
      "component": "tasks",
      "legacyMaterial": null
    },
    "requiredCapabilities": [
      "code_generation",
      "local_program_preview"
    ],
    "uses": [],
    "kind": "program",
    "practiceType": "program",
    "programMode": "tasks",
    "sourceId": null,
    "coverSrc": "./assets/brand/covers-v2/course-15.webp",
    "outcome": "任务小管家",
    "checks": [
      "加、改、删互不影响",
      "剩下几条、数字和筛选都对",
      "关掉再打开，保存的作品还在，打开还能接着加任务"
    ],
    "summary": "认识程序状态；描述操作后的变化；验证保存与恢复",
    "group": "交互作品",
    "type": "主题实践",
    "elective": false,
    "prompt": "做一个班级任务小管家：最上面一个输入框提示“写一条新任务”，旁边是“添加”按钮；点“添加”，任务要真的出现在下面的清单里，空着点要提示先写任务。每条任务前面有勾选框，勾上就变成完成的样子（变灰、划掉），再点一下能恢复；点任务名字可以直接改字；每条后面有“删除”，点了先在页面里问“要删掉这条吗”，给“确认删除”和“取消”两个按钮，删错了还能“撤销”。顶部一直显示“还剩几项没完成”，并且能切换看全部或只看没完成的。不需要账号，不需要联网，不要用弹窗，把清单保存在这台设备上，刷新后还在；如果这台设备不让存，程序也要照常能用，不要报错停下。",
    "standardPrompt": "做一个班级任务小管家：最上面一个输入框提示“写一条新任务”，旁边是“添加”按钮；点“添加”，任务要真的出现在下面的清单里，空着点要提示先写任务。每条任务前面有勾选框，勾上就变成完成的样子（变灰、划掉），再点一下能恢复；点任务名字可以直接改字；每条后面有“删除”，点了先在页面里问“要删掉这条吗”，给“确认删除”和“取消”两个按钮，删错了还能“撤销”。顶部一直显示“还剩几项没完成”，并且能切换看全部或只看没完成的。不需要账号，不需要联网，不要用弹窗，把清单保存在这台设备上，刷新后还在；如果这台设备不让存，程序也要照常能用，不要报错停下。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "local",
    "requiresModel": false
  },
  {
    "designKey": "next-16",
    "number": 16,
    "track": "low",
    "module": "交互作品",
    "title": "做一场森林基地保卫战",
    "goals": [
      "认识事件与自动规则",
      "把塔的能力说清楚",
      "观察实际弹道与胜负"
    ],
    "conceptQuestion": "塔怎样从发现怪物到真正命中怪物？",
    "narration": "游戏里的自动攻击可以由程序规则完成，不需要每座塔都装一个会学习的AI。怪物进入范围、塔发射、子弹命中、血量减少，是有先后关系的事件。画面有效果，还要看规则有没有真的发生。",
    "diagramAndExperiment": "依次亮起“进入范围→发射→飞行→命中→掉血”。先解释链条，再暂停与继续一颗在途子弹，比较普通攻击、减速和范围攻击。",
    "demonstrationAndGuide": "沿用已认可的完整塔防，包括飞行子弹、命中、击败碎片、金币、升级、六波与重开。老师示范建塔位置对射程的影响。",
    "practiceAndUpgrade": "让保卫战更好玩一点。试玩后挑一个问题：开局太难、塔的用处分不清，或怪物太慢。告诉AI希望怎么改，再用同一种建塔方法玩一次，比较变化。",
    "promptTemplate": "基于这款森林基地保卫战，保留三种塔、真实子弹、金币、升级和六波挑战，把〔一个已支持的开局条件〕改成〔新要求〕。其他规则保留。给能试玩的版本，并说明你实际改变了什么；做不到的先告诉我。",
    "artifactAndChecks": "自己的塔防版本；①真能发射、真能打中；②改过的数值在游戏里生效；③守住或失守都有结局，重开回到开局。",
    "reusableLegacySources": [
      "earth-16"
    ],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      18
    ],
    "implementationStatus": "design-only",
    "subtitle": "代码生成 · 游戏循环",
    "id": "earth-v2-16",
    "introduction": {
      "title": "森林基地发来求助",
      "background": "森林里的小怪物沿着小路朝基地走来。团团要在路边安排防御塔，守住基地。他希望看见塔发射子弹，怪物被击中后有清楚的反应。",
      "tuantuan": "我想做一场真的能玩的保卫战。",
      "diandian": "从塔怎样攻击开始，把游戏里要发生的事说出来。",
      "mission": "做一个有攻击、命中和胜负的塔防游戏。"
    },
    "entryRoute": "#lesson/earth-v2-16/intro",
    "contentKey": "forest-defense",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 16,
    "globalNumber": 16,
    "concept": {
      "question": "塔怎样从发现怪物到真正命中怪物？",
      "narration": "游戏里的自动攻击可以由程序规则完成，不需要每座塔都装一个会学习的AI。怪物进入范围、塔发射、子弹命中、血量减少，是有先后关系的事件。画面有效果，还要看规则有没有真的发生。",
      "diagram": [
        "怪物进入范围",
        "发射与飞行",
        "命中后扣血"
      ],
      "experiment": {
        "nodes": [
          "怪物进入范围",
          "发射与飞行",
          "命中后扣血"
        ],
        "title": "自动攻击也能由规则完成",
        "options": [
          {
            "label": "刚发射",
            "output": "子弹还在飞，怪物不应提前掉血。",
            "why": "看清事件先后。"
          },
          {
            "label": "真正命中",
            "output": "命中后扣血，击败后有纸片散开。",
            "why": "画面反馈要与实际状态对应。"
          }
        ]
      },
      "takeaway": [
        "看清事件先后。",
        "画面反馈要与实际状态对应。"
      ]
    },
    "demonstration": {
      "component": "tower",
      "legacyMaterial": 16
    },
    "requiredCapabilities": [
      "code_generation",
      "local_program_preview"
    ],
    "uses": [],
    "kind": "program",
    "practiceType": "program",
    "programMode": "tower",
    "sourceNumber": 16,
    "sourceId": "earth-16",
    "coverSrc": "./assets/brand/covers/course-16.jpg",
    "outcome": "自己的塔防版本",
    "checks": [
      "真能发射、真能打中",
      "改过的数值在游戏里生效",
      "守住或失守都有结局，重开回到开局"
    ],
    "summary": "认识事件与自动规则；把塔的能力说清楚；观察实际弹道与胜负",
    "group": "交互作品",
    "type": "主题实践",
    "elective": false,
    "prompt": "基于这款森林基地保卫战，保留三种塔、真实子弹、金币、升级和六波挑战，把〔一个已支持的开局条件〕改成〔新要求〕。其他规则保留。给能试玩的版本，并说明你实际改变了什么；做不到的先告诉我。",
    "standardPrompt": "基于这款森林基地保卫战，保留三种塔、真实子弹、金币、升级和六波挑战，把〔一个已支持的开局条件〕改成〔新要求〕。其他规则保留。给能试玩的版本，并说明你实际改变了什么；做不到的先告诉我。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "local",
    "requiresModel": false
  },
  {
    "designKey": "next-17",
    "number": 1,
    "track": "high",
    "module": "森林探险项目",
    "title": "定下森林探险的玩法",
    "goals": [
      "说清想做的游戏",
      "分出必须先做的规则",
      "完成可玩的第一版"
    ],
    "conceptQuestion": "一个游戏先要有哪些规则才能玩？",
    "narration": "做游戏需要告诉AI玩家是谁、怎样操作、目标是什么、什么时候结束。先把这些做通，才有依据增加角色和场景。把任务拆小，是让每一步能被实际检查；不是把同一个画面换几个标题。",
    "diagramAndExperiment": "展示整个四课项目的交付链。将“移动、收星、胜负”和“新皮肤、开场动画”等卡片放入先完成或随后增加的区域，说明没有基本规则时哪些内容无法检验。",
    "demonstrationAndGuide": "把完整版森林探险与本课的基础原型并排看：完整版有角色、场景和大王，本课原型只保留移动、收星、结束三件规则。老师示范先说出规则，再打开最小可玩版，依次检查这三件事，占位图不算成品。",
    "practiceAndUpgrade": "定一个你自己的获胜条件。保留移动和收星，把开门条件改成你想要的规则，例如“收齐星星且至少剩两颗心”。请AI只实现最小可玩版，分别试试满足和没满足条件时能不能过关，后面的角色、关卡、测试留到接下来几课再加。",
    "promptTemplate": "先做《〔游戏名〕》的最小可玩原型，只实现这几条：箭头移动、收齐五颗星、走到星门获胜、碰到怪物扣心、失败可重来。用简单占位角色和背景即可，给能直接试玩的完整 HTML。这一课不要提前加第二位角色、关卡草图、昼夜场景或纸箱大王——那些是后面三课各自的任务。请在最后列出你实现了哪几条规则，方便我逐条试。",
    "artifactAndChecks": "玩法卡和原型；①操作、目标、怎么算输赢写清；②原型里这些规则真生效；③写明下一课加什么，占位图不当成品。",
    "reusableLegacySources": [
      "mars-17"
    ],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      18
    ],
    "implementationStatus": "design-only",
    "subtitle": "项目设计 · 把规则定清楚",
    "id": "mars-v2-17",
    "introduction": {
      "title": "新的森林探险，先定怎么玩",
      "background": "团团准备做一款森林探险游戏。玩家要收星星、找出口，可从哪里开始、怎样才算赢，现在还只有一些零散的想法。",
      "tuantuan": "我想让别人打开以后真的能玩。",
      "diandian": "这次从玩法开始，后面再一起做角色、地图和测试。",
      "mission": "做出能移动、收星和到达出口的游戏初版。"
    },
    "entryRoute": "#lesson/mars-v2-17/intro",
    "contentKey": "forest-rules",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 17,
    "globalNumber": 17,
    "concept": {
      "question": "一个游戏先要有哪些规则才能玩？",
      "narration": "做游戏需要告诉AI玩家是谁、怎样操作、目标是什么、什么时候结束。先把这些做通，才有依据增加角色和场景。把任务拆小，是让每一步能被实际检查；不是把同一个画面换几个标题。",
      "diagram": [
        "玩家和目标",
        "最小可玩版本",
        "逐步增加内容"
      ],
      "experiment": {
        "nodes": [
          "玩家和目标",
          "最小可玩版本",
          "逐步增加内容"
        ],
        "title": "先做什么，才能知道游戏能不能玩？",
        "options": [
          {
            "label": "先做移动、收星和胜负",
            "output": "已经能实际操作并判断结果。",
            "why": "先把基本过程跑通。"
          },
          {
            "label": "先做漂亮开场",
            "output": "开场做完，仍不知道收星和结束是否成立。",
            "why": "装饰不能替代玩法原型。"
          }
        ]
      },
      "takeaway": [
        "先把基本过程跑通。",
        "装饰不能替代玩法原型。"
      ]
    },
    "demonstration": {
      "component": "forestPlan",
      "legacyMaterial": 17
    },
    "requiredCapabilities": [
      "code_generation",
      "local_program_preview"
    ],
    "uses": [],
    "kind": "program",
    "practiceType": "program",
    "programMode": "forestPlan",
    "sourceNumber": 17,
    "sourceId": "mars-17",
    "coverSrc": "./assets/brand/covers/course-17.jpg",
    "outcome": "玩法卡和原型",
    "checks": [
      "操作、目标、怎么算输赢写清",
      "原型里这些规则真生效",
      "写明下一课加什么，占位图不当成品"
    ],
    "summary": "说清想做的游戏；分出必须先做的规则；完成可玩的第一版",
    "group": "森林探险项目",
    "type": "项目第1步",
    "elective": false,
    "prompt": "先做《〔游戏名〕》的最小可玩原型，只实现这几条：箭头移动、收齐五颗星、走到星门获胜、碰到怪物扣心、失败可重来。用简单占位角色和背景即可，给能直接试玩的完整 HTML。这一课不要提前加第二位角色、关卡草图、昼夜场景或纸箱大王——那些是后面三课各自的任务。请在最后列出你实现了哪几条规则，方便我逐条试。",
    "standardPrompt": "先做《〔游戏名〕》的最小可玩原型，只实现这几条：箭头移动、收齐五颗星、走到星门获胜、碰到怪物扣心、失败可重来。用简单占位角色和背景即可，给能直接试玩的完整 HTML。这一课不要提前加第二位角色、关卡草图、昼夜场景或纸箱大王——那些是后面三课各自的任务。请在最后列出你实现了哪几条规则，方便我逐条试。",
    "projectId": "forest-project",
    "projectStep": 1,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "local",
    "requiresModel": false
  },
  {
    "designKey": "next-18",
    "number": 2,
    "track": "high",
    "module": "森林探险项目",
    "title": "设计森林探险的角色图",
    "goals": [
      "说清角色的外形特征",
      "用AI分别生成角色图",
      "看图提出修改并保存素材"
    ],
    "conceptQuestion": "怎样让AI画出我想要的角色？",
    "narration": "图像模型会根据文字描述和参考图生成新图片。说明衣服、颜色、动作，带上团团的参考图，能让画面更接近自己的想法。角色要分开生成，检查身体完整、画风搭配，再用提示词修改。",
    "diagramAndExperiment": "展示团团和小飞鸟的独立角色图。比较只说“画个主角”和写清外形、带上参考图时的要求；学生找出生成后要检查的身体、配色和画风。",
    "demonstrationAndGuide": "老师示范先选团团，带上角色参考图生成一幅完整角色图，再切换小飞鸟生成第二幅。展示如何用提示词补齐翅膀或调整配色，采用图片后放进角色图集。",
    "practiceAndUpgrade": "画出探险队的两位主角。先设计团团，再设计小飞鸟。自己选一个新动作或配色，请AI一次只画一位；把两张图放在一起，检查身体是否完整、画风是否搭配。",
    "promptTemplate": "请为森林探险画一张〔团团／小飞鸟〕的独立角色图。外形是〔头发或羽毛、衣服、颜色〕，动作是〔站立／挥手／展开翅膀〕，采用温暖的水彩绘本画风。只画一位角色，完整身体，四周留白，背景简单，不写字。想修改时，只改我说的地方，其他外形保留。",
    "artifactAndChecks": "两张角色图；①团团和小飞鸟各有一张；②手脚齐全，外形符合设定；③两张画风像同一套。",
    "reusableLegacySources": [
      "mars-18"
    ],
    "usesNewLessonNumbers": [
      17
    ],
    "referenceBPagesForAdaptedIdeas": [
      18
    ],
    "implementationStatus": "implemented",
    "subtitle": "角色设定 · 画风统一",
    "id": "mars-v2-18",
    "introduction": {
      "title": "给探险队画两位主角",
      "background": "森林探险的玩法有了，主角还没定下样子。团团想穿上自己的橙色上衣，小飞鸟也需要一张能单独使用的角色图。",
      "tuantuan": "我想先把主角画出来，能看清它们的全身。",
      "diandian": "说清外形，一次画一位。画得不满意，我们再告诉AI改哪里。",
      "mission": "生成团团和小飞鸟的两张独立角色图。"
    },
    "entryRoute": "#lesson/mars-v2-18/intro",
    "contentKey": "forest-characters",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 18,
    "globalNumber": 18,
    "concept": {
      "question": "怎样让AI画出我想要的角色？",
      "narration": "图像模型会根据文字描述和参考图生成新图片。说明衣服、颜色、动作，带上团团的参考图，能让画面更接近自己的想法。角色要分开生成，检查身体完整、画风搭配，再用提示词修改。",
      "diagram": [
        "角色外形要求",
        "AI生成图片",
        "看图提出修改"
      ],
      "experiment": {
        "nodes": [
          "角色外形要求",
          "AI生成图片",
          "看图提出修改"
        ],
        "title": "怎样让角色完整、画风统一？",
        "options": [
          {
            "label": "只说“画个主角”",
            "output": "人物外形不确定，可能不是你想要的角色。",
            "why": "把衣服、颜色和动作说清楚。"
          },
          {
            "label": "说清外形并带参考图",
            "output": "黑色短发、橙色上衣、蓝色背带裤，完整身体，背景简单。",
            "why": "生成后检查脚和手有没有被裁掉，再用提示词修改。"
          }
        ]
      },
      "takeaway": [
        "把衣服、颜色和动作说清楚。",
        "生成后检查脚和手有没有被裁掉，再用提示词修改。"
      ]
    },
    "demonstration": {
      "component": "image",
      "legacyMaterial": 18
    },
    "requiredCapabilities": [
      "image_generation"
    ],
    "uses": [
      "mars-v2-17"
    ],
    "kind": "image",
    "practiceType": "image",
    "programMode": null,
    "sourceNumber": 18,
    "sourceId": "mars-18",
    "coverSrc": "./assets/brand/covers/course-18.jpg",
    "outcome": "两张角色图",
    "checks": [
      "团团和小飞鸟各有一张",
      "手脚齐全，外形符合设定",
      "两张画风像同一套"
    ],
    "summary": "说清角色的外形特征；用AI分别生成角色图；看图提出修改并保存素材",
    "group": "森林探险项目",
    "type": "项目第2步",
    "elective": false,
    "prompt": "请为森林探险画一张〔团团／小飞鸟〕的独立角色图。外形是〔头发或羽毛、衣服、颜色〕，动作是〔站立／挥手／展开翅膀〕，采用温暖的水彩绘本画风。只画一位角色，完整身体，四周留白，背景简单，不写字。想修改时，只改我说的地方，其他外形保留。",
    "standardPrompt": "请为森林探险画一张〔团团／小飞鸟〕的独立角色图。外形是〔头发或羽毛、衣服、颜色〕，动作是〔站立／挥手／展开翅膀〕，采用温暖的水彩绘本画风。只画一位角色，完整身体，四周留白，背景简单，不写字。想修改时，只改我说的地方，其他外形保留。",
    "projectId": "forest-project",
    "projectStep": 2,
    "previousId": "mars-v2-17",
    "templatePreviousId": "mars-v2-17",
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "materials",
    "requiresModel": true
  },
  {
    "designKey": "next-19",
    "number": 3,
    "track": "high",
    "module": "森林探险项目",
    "title": "画出能走通的森林关卡",
    "goals": [
      "区分背景与障碍",
      "安排可达路线",
      "把视觉场景与实际碰撞对齐"
    ],
    "conceptQuestion": "画面上的障碍和实际不能走的地方怎样对应？",
    "narration": "游戏背景负责营造环境，障碍规则决定哪里不能走。看起来像石头的东西如果能穿过，会让玩家困惑；好看的地图如果没有通路，也无法完成任务。场景图和程序需要对应起来。",
    "diagramAndExperiment": "同一关卡切换“看画面”和“看可走区域”。示范石头区域与碰撞区域重合，再让学生找一条能经过所有星星、最终到星门的路线。",
    "demonstrationAndGuide": "看两张对照图：一张把树木画成挡路的墙，一张把树木当装饰、只用石头挡路。老师示范在关卡网格里摆起点、石头、星星和星门，用可达性检查找出被圈住的星星，再让两位角色各走一遍。",
    "practiceAndUpgrade": "做一条有岔路的探险路线。保留角色和玩法，自己决定一条近路和一条安全的远路。让AI只调整石头与星星的位置，不要改角色能力或获胜规则；两条路线都亲自走一遍。",
    "promptTemplate": "只调整这一版的关卡布局，不改角色能力和获胜规则。按我在关卡网格里摆好的位置〔起点／石头／星星／星门〕摆放：石头必须真的挡住人，树木等装饰不能挡路；五颗星和星门都要从起点走得到，不要把装饰放成误导玩家的障碍。保留上一课的两位角色与已定玩法，不要新增大王或新玩法。完成后说明哪些格子是障碍、哪条路线能走通，给能走通的版本。",
    "artifactAndChecks": "森林关卡；①石头挡得住人；②五颗星和星门都走得到；③黑天白天都看得清角色和危险。",
    "reusableLegacySources": [
      "mars-19"
    ],
    "usesNewLessonNumbers": [
      17,
      18
    ],
    "referenceBPagesForAdaptedIdeas": [
      18
    ],
    "implementationStatus": "design-only",
    "subtitle": "关卡设计 · 碰撞与路径",
    "id": "mars-v2-19",
    "introduction": {
      "title": "森林地图还缺一条好走的路",
      "background": "主角准备出发了，森林里却还要安排星星、石头和出口。团团想把地图画得好看，也想让每一颗星都拿得到。",
      "tuantuan": "石头能挡路，可不能把所有路都堵住。",
      "diandian": "你来安排位置，再亲自走一遍看看。",
      "mission": "做一张有障碍、能收齐星星并走到出口的游戏地图。"
    },
    "entryRoute": "#lesson/mars-v2-19/intro",
    "contentKey": "forest-map",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 19,
    "globalNumber": 19,
    "concept": {
      "question": "画面上的障碍和实际不能走的地方怎样对应？",
      "narration": "游戏背景负责营造环境，障碍规则决定哪里不能走。看起来像石头的东西如果能穿过，会让玩家困惑；好看的地图如果没有通路，也无法完成任务。场景图和程序需要对应起来。",
      "diagram": [
        "场景草图",
        "障碍与碰撞区域",
        "找可达路线"
      ],
      "experiment": {
        "nodes": [
          "场景草图",
          "障碍与碰撞区域",
          "找可达路线"
        ],
        "title": "好看和走得通都要检查",
        "options": [
          {
            "label": "石头只是装饰",
            "output": "玩家可能直接穿过，看起来会困惑。",
            "why": "可见障碍需要与规则对应。"
          },
          {
            "label": "石头挡路，出口可达",
            "output": "路线能经过五颗星，并最终到星门。",
            "why": "用实际移动检查，不只看地图。"
          }
        ]
      },
      "takeaway": [
        "可见障碍需要与规则对应。",
        "用实际移动检查，不只看地图。"
      ]
    },
    "demonstration": {
      "component": "forestScene",
      "legacyMaterial": 19
    },
    "requiredCapabilities": [
      "code_generation",
      "local_program_preview"
    ],
    "uses": [
      "mars-v2-17",
      "mars-v2-18"
    ],
    "kind": "program",
    "practiceType": "program",
    "programMode": "forestScene",
    "sourceNumber": 19,
    "sourceId": "mars-19",
    "coverSrc": "./assets/brand/covers/course-19.jpg",
    "outcome": "森林关卡",
    "checks": [
      "石头挡得住人",
      "五颗星和星门都走得到",
      "黑天白天都看得清角色和危险"
    ],
    "summary": "区分背景与障碍；安排可达路线；把视觉场景与实际碰撞对齐",
    "group": "森林探险项目",
    "type": "项目第3步",
    "elective": false,
    "prompt": "只调整这一版的关卡布局，不改角色能力和获胜规则。按我在关卡网格里摆好的位置〔起点／石头／星星／星门〕摆放：石头必须真的挡住人，树木等装饰不能挡路；五颗星和星门都要从起点走得到，不要把装饰放成误导玩家的障碍。保留上一课的两位角色与已定玩法，不要新增大王或新玩法。完成后说明哪些格子是障碍、哪条路线能走通，给能走通的版本。",
    "standardPrompt": "只调整这一版的关卡布局，不改角色能力和获胜规则。按我在关卡网格里摆好的位置〔起点／石头／星星／星门〕摆放：石头必须真的挡住人，树木等装饰不能挡路；五颗星和星门都要从起点走得到，不要把装饰放成误导玩家的障碍。保留上一课的两位角色与已定玩法，不要新增大王或新玩法。完成后说明哪些格子是障碍、哪条路线能走通，给能走通的版本。",
    "projectId": "forest-project",
    "projectStep": 3,
    "previousId": "mars-v2-18",
    "templatePreviousId": "mars-v2-18",
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "local",
    "requiresModel": false
  },
  {
    "designKey": "next-20",
    "number": 4,
    "track": "high",
    "module": "森林探险项目",
    "title": "请同学试玩并改好游戏",
    "goals": [
      "用实际操作报告问题",
      "复查修改是否有效",
      "交付同学能打开的游戏"
    ],
    "conceptQuestion": "怎样把实际遇到的问题说给AI听？",
    "narration": "测试是按一种操作看看实际发生了什么。告诉AI“游戏不好玩”很难改；说明“我怎样操作、应该出现什么、实际出现什么”，才便于定位。修好后还要重试，也要看其他规则有没有受到影响。",
    "diagramAndExperiment": "“操作→期待→实际→修改→重新测试”。对比一条模糊评价和一条带复现步骤的记录，把后者的操作、期待与实际用不同颜色标出。",
    "demonstrationAndGuide": "用课堂验证过的「故障对照样例」讲解，不故意破坏学生自己的作品。老师示范把一次试玩写成「怎样操作／希望出现／实际看到／要保留什么」，再按同一操作重试修改版，确认只有那一处变了。",
    "practiceAndUpgrade": "请同学试玩，从真实反应里挑一个问题写成报告。让AI只修这一处，先重复原来出问题的操作，再检查收星、大王、星门和重开有没有被带坏；没问题也可以写「这几项已通过」。",
    "promptTemplate": "只处理我这份试玩报告里的一个问题：我在〔版本〕中这样操作〔步骤〕，希望出现〔期待〕，实际却是〔观察〕。请保留〔已经正常的规则，例如收星、大王、星门、重开〕，不要借机重做整个游戏，也不要增加新玩法或新角色。改完说明改了哪一处、影响范围有多大，给可试玩版本，我会按同样步骤重试。",
    "artifactAndChecks": "游戏文件与试玩记录；①收星、大王、星门、重开都正常；②记录写的是同学真实反应；③下载的文件单独打开也能玩。",
    "reusableLegacySources": [
      "mars-20"
    ],
    "usesNewLessonNumbers": [
      17,
      18,
      19
    ],
    "referenceBPagesForAdaptedIdeas": [
      18
    ],
    "implementationStatus": "design-only",
    "subtitle": "测试迭代 · 从试玩到发布",
    "id": "mars-v2-20",
    "introduction": {
      "title": "请第一位玩家来试试",
      "background": "森林探险快做好了。团团请同学试玩，对方收齐了星星，星门却没打开。还有哪些地方需要改，才能放心请更多人来玩呢？",
      "tuantuan": "我得把卡住的地方找出来。",
      "diandian": "把你怎么操作、看见了什么告诉AI，改完再试一次。",
      "mission": "修好游戏中的一处问题，做出可分享的版本。"
    },
    "entryRoute": "#lesson/mars-v2-20/intro",
    "contentKey": "forest-testing",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 20,
    "globalNumber": 20,
    "concept": {
      "question": "怎样把实际遇到的问题说给AI听？",
      "narration": "测试是按一种操作看看实际发生了什么。告诉AI“游戏不好玩”很难改；说明“我怎样操作、应该出现什么、实际出现什么”，才便于定位。修好后还要重试，也要看其他规则有没有受到影响。",
      "diagram": [
        "实际操作",
        "期待与实际差别",
        "修改后重试"
      ],
      "experiment": {
        "nodes": [
          "实际操作",
          "期待与实际差别",
          "修改后重试"
        ],
        "title": "怎样描述问题更容易处理？",
        "options": [
          {
            "label": "“游戏不好玩”",
            "output": "没有说明怎样操作、哪里与期待不同。",
            "why": "可以进一步描述实际情况。"
          },
          {
            "label": "“收齐五颗星，星门仍没开”",
            "output": "操作：收齐；期待：开门；实际：没开。",
            "why": "同样的步骤能用于修好后复查。"
          }
        ]
      },
      "takeaway": [
        "可以进一步描述实际情况。",
        "同样的步骤能用于修好后复查。"
      ]
    },
    "demonstration": {
      "component": "forestRelease",
      "legacyMaterial": 20
    },
    "requiredCapabilities": [
      "code_generation",
      "local_program_preview"
    ],
    "uses": [
      "mars-v2-17",
      "mars-v2-18",
      "mars-v2-19"
    ],
    "kind": "program",
    "practiceType": "program",
    "programMode": "forestRelease",
    "sourceNumber": 20,
    "sourceId": "mars-20",
    "coverSrc": "./assets/brand/covers/course-20.jpg",
    "outcome": "游戏文件与试玩记录",
    "checks": [
      "收星、大王、星门、重开都正常",
      "记录写的是同学真实反应",
      "下载的文件单独打开也能玩"
    ],
    "summary": "用实际操作报告问题；复查修改是否有效；交付同学能打开的游戏",
    "group": "森林探险项目",
    "type": "项目第4步",
    "elective": false,
    "prompt": "只处理我这份试玩报告里的一个问题：我在〔版本〕中这样操作〔步骤〕，希望出现〔期待〕，实际却是〔观察〕。请保留〔已经正常的规则，例如收星、大王、星门、重开〕，不要借机重做整个游戏，也不要增加新玩法或新角色。改完说明改了哪一处、影响范围有多大，给可试玩版本，我会按同样步骤重试。",
    "standardPrompt": "只处理我这份试玩报告里的一个问题：我在〔版本〕中这样操作〔步骤〕，希望出现〔期待〕，实际却是〔观察〕。请保留〔已经正常的规则，例如收星、大王、星门、重开〕，不要借机重做整个游戏，也不要增加新玩法或新角色。改完说明改了哪一处、影响范围有多大，给可试玩版本，我会按同样步骤重试。",
    "projectId": "forest-project",
    "projectStep": 4,
    "previousId": "mars-v2-19",
    "templatePreviousId": "mars-v2-19",
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "local",
    "requiresModel": false
  },
  {
    "designKey": "next-21",
    "number": 5,
    "track": "high",
    "module": "资料、数据与助手",
    "title": "给校园展览做问答助手",
    "goals": [
      "认识给定资料库：资料是外部给的，换资料结论就跟着变",
      "把找资料与组织回答分两步：先找原句，再写带编号的回答",
      "资料冲突或没写时停下来，列出冲突请老师确认，不编答案"
    ],
    "conceptQuestion": "助手怎样根据资料回答，找不到资料时怎么办？",
    "narration": "资料问答助手先从给定材料中找相关内容，再组织回答。把资料放进助手，不等于重新训练了基础模型，也不保证每次都找对。回答要指向资料；资料没写就说没写，两处资料说法相反就列出来请老师确认。资料是外部给的，换一份资料，结论也要跟着变。",
    "diagramAndExperiment": "“问题→查找资料片段→结合片段回答→查看出处”，把「找资料」和「组织回答」分成两步。准备四张展品资料卡，其中一张是未经核对的补充说明，与已核对资料说法相反。分别问三种情况：资料里有原句、两处说法不一致、资料完全没提；先解释每一步查到了什么，再让学生照着写一句带编号的回答。",
    "demonstrationAndGuide": "可回看资料的展览助手。老师先说明只有标注「已核对」的资料能当依据，再依序演示三种情况：①问叶片分类器用什么训练，只有 S2 命中，引用原句回答；②问太阳能小车没有光照能否持续运行，S1 与 S4 同时命中且说法相反，把两句都列出来写「需要老师确认」；③问展览几点闭馆，四张卡都查不到，写「资料里没有，请补充资料」。最后改掉一张资料卡再查同一个问题，让学生看到结论跟着资料变。",
    "practiceAndUpgrade": "三种情况各问一次，每次都走完两步：先点「查找资料原句」看命中哪几张、是哪一种情况，再写一句带资料编号的回答。①资料里有原句：引用原句并说明；②两处说法不一致：把两句都列出，请老师确认，不自己挑一个；③资料里没提：写「资料里没有」，不能凭印象补。最后改一张资料卡或换一个问题重新查找，记录结论有没有变，并说出为什么。",
    "promptTemplate": "你是校园展览的问答助手，只根据我提供的资料卡回答，不要用常识补充资料里没有的内容。第 1 步：找出与问题相关的原句，写出它的资料编号（如 S1、S4）。第 2 步：把原句改写成同学听得懂的话，并在末尾标「依据：资料编号」。遇到三种情况分别这样处理：有对应原句就引用并说明；查到两处说法不一致，就把两句都列出来，写「需要老师确认」，不要自己选一个；资料完全没提，就写「资料里没有，请补充资料」，不要编答案。我改过资料卡后要按新资料重新查找，不能沿用上一次的结论。资料：〔已核对材料与未核对材料，请分别标明〕。",
    "artifactAndChecks": "展览问答助手；①每个回答都标出资料编号，能指回某一条原句；②资料冲突时列出两处说法请老师确认，资料里没有的就写“资料里没有”，不编答案；③换一张资料卡或换一个资料外问题重新查找，结论跟着资料变并说明原因。",
    "reusableLegacySources": [],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      15,
      18
    ],
    "implementationStatus": "design-only",
    "subtitle": "RAG 检索增强 · 答话有出处",
    "id": "mars-v2-21",
    "introduction": {
      "title": "科技展需要一位问答小帮手",
      "background": "科技展就要开放了，大家总问太阳能小车和展品的事。团团想准备一个小帮手，回答时能说清消息来自哪份展览资料。",
      "tuantuan": "它能先查我们的资料，再回答吗？",
      "diandian": "先把可靠资料放在一起，从一个具体问题开始。",
      "mission": "用展览资料做一份带出处的问答。"
    },
    "entryRoute": "#lesson/mars-v2-21/intro",
    "contentKey": "exhibition-assistant",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 21,
    "globalNumber": 21,
    "concept": {
      "question": "助手怎样根据资料回答，找不到资料时怎么办？",
      "narration": "资料问答助手先从给定材料中找相关内容，再组织回答。把资料放进助手，不等于重新训练了基础模型，也不保证每次都找对。回答要指向资料；资料没写就说没写，两处资料说法相反就列出来请老师确认。资料是外部给的，换一份资料，结论也要跟着变。",
      "diagram": [
        "给定资料",
        "查找相关片段",
        "带出处回答"
      ],
      "experiment": {
        "nodes": [
          "给定资料",
          "查找相关片段",
          "带出处回答"
        ],
        "title": "查到的资料互相矛盾，或者根本没写，应该怎样回答？",
        "options": [
          {
            "label": "只有一处对应原句",
            "output": "先展示资料原句和编号，再写成同学听得懂的话。",
            "why": "出处仍需检查，找到不等于一定用对。"
          },
          {
            "label": "两处说法不一致",
            "output": "把两句都列出来，写“需要老师确认”，不自己挑一个。",
            "why": "资料有已核对与未核对之分，助手不能替老师判定。"
          },
          {
            "label": "资料完全没说",
            "output": "说明“资料里没有，请补充资料”，不凭印象补答案。",
            "why": "放入资料不是重新训练基础模型。"
          }
        ]
      },
      "takeaway": [
        "出处仍需检查，找到不等于一定用对。",
        "资料有已核对与未核对之分，助手不能替老师判定。",
        "放入资料不是重新训练基础模型。"
      ]
    },
    "demonstration": {
      "component": "retrieval",
      "legacyMaterial": null
    },
    "requiredCapabilities": [
      "source_retrieval",
      "grounded_answer"
    ],
    "uses": [],
    "kind": "text",
    "practiceType": "retrieval",
    "programMode": null,
    "sourceId": null,
    "coverSrc": "./assets/brand/covers-v2/course-21.webp",
    "outcome": "展览问答助手",
    "checks": [
      "每个回答都标出资料编号，能指回某一条原句",
      "资料冲突时列出两处说法请老师确认，资料里没有的就写“资料里没有”，不编答案",
      "换一张资料卡或换一个资料外问题重新查找，结论跟着资料变并说明原因"
    ],
    "summary": "认识给定资料库：资料是外部给的，换资料结论就跟着变；把找资料与组织回答分两步：先找原句，再写带编号的回答；资料冲突或没写时停下来，列出冲突请老师确认，不编答案",
    "group": "资料、数据与助手",
    "type": "主题实践",
    "elective": false,
    "prompt": "你是校园展览的问答助手，只根据我提供的资料卡回答，不要用常识补充资料里没有的内容。第 1 步：找出与问题相关的原句，写出它的资料编号（如 S1、S4）。第 2 步：把原句改写成同学听得懂的话，并在末尾标「依据：资料编号」。遇到三种情况分别这样处理：有对应原句就引用并说明；查到两处说法不一致，就把两句都列出来，写「需要老师确认」，不要自己选一个；资料完全没提，就写「资料里没有，请补充资料」，不要编答案。我改过资料卡后要按新资料重新查找，不能沿用上一次的结论。资料：〔已核对材料与未核对材料，请分别标明〕。",
    "standardPrompt": "你是校园展览的问答助手，只根据我提供的资料卡回答，不要用常识补充资料里没有的内容。第 1 步：找出与问题相关的原句，写出它的资料编号（如 S1、S4）。第 2 步：把原句改写成同学听得懂的话，并在末尾标「依据：资料编号」。遇到三种情况分别这样处理：有对应原句就引用并说明；查到两处说法不一致，就把两句都列出来，写「需要老师确认」，不要自己选一个；资料完全没提，就写「资料里没有，请补充资料」，不要编答案。我改过资料卡后要按新资料重新查找，不能沿用上一次的结论。资料：〔已核对材料与未核对材料，请分别标明〕。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "materials",
    "requiresModel": true
  },
  {
    "designKey": "next-22",
    "number": 6,
    "track": "high",
    "module": "资料、数据与助手",
    "title": "把班级节水记录变成图表",
    "goals": [
      "认识数据与结论的关系",
      "整理缺失和单位",
      "核对图表与数字"
    ],
    "conceptQuestion": "图表和结论怎样回到原始数据检查？",
    "narration": "AI能帮助整理表格、提出比较角度，但记录里没量到的数字不能自己补。图表的单位和刻度会影响我们怎样理解变化。计算和绘图应能按原数据复查，不能只相信一段看起来合理的结论。",
    "diagramAndExperiment": "“记录→检查数据→计算与画图→结论”。用教师提供的模拟用水记录，标出漏填、单位不一致和异常值；同一组数换两种刻度，讨论图形印象为何不同。",
    "demonstrationAndGuide": "数据表、可核对的柱状图与两句有限结论。示范说明单位，保留原表，逐项核对图表读数，不把相关变化直接说成因果。",
    "practiceAndUpgrade": "补一条记录，看看结论怎么变。先查看缺了一天的数据，再填入老师提供的周三记录。请AI重新整理，比较总量和建议哪里变了，别把空白当成0。",
    "promptTemplate": "根据这份课堂用水记录〔表格〕，先检查单位、漏填和异常。不要编缺失值。按原数据制作〔图表类型〕，给清楚标题与单位，说明哪些结论有数字支持、哪些还不能判断。我会逐项核对。",
    "artifactAndChecks": "节水图表报告；①原始记录能翻回去看；②单位、读数、比较没错；③建议是从数据里看出来的，不是编的。",
    "reusableLegacySources": [],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      12,
      15
    ],
    "implementationStatus": "design-only",
    "subtitle": "数据分析 · 把记录画成图表",
    "id": "mars-v2-22",
    "introduction": {
      "title": "班级的用水记录说明了什么？",
      "background": "团团记下了几天的用水量，想看看哪天用得多、哪天少。翻开记录才发现，中间有一天忘记记了，这张图还能怎么画呢？",
      "tuantuan": "我想让大家一眼看出这些数的变化。",
      "diandian": "带上原记录和单位，我们把它们画成图。",
      "mission": "把用水记录做成图表，保留没有记录的那一天。"
    },
    "entryRoute": "#lesson/mars-v2-22/intro",
    "contentKey": "water-data",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 22,
    "globalNumber": 22,
    "concept": {
      "question": "图表和结论怎样回到原始数据检查？",
      "narration": "AI能帮助整理表格、提出比较角度，但记录里没量到的数字不能自己补。图表的单位和刻度会影响我们怎样理解变化。计算和绘图应能按原数据复查，不能只相信一段看起来合理的结论。",
      "diagram": [
        "原始记录",
        "核对、计算与绘图",
        "有限结论"
      ],
      "experiment": {
        "nodes": [
          "原始记录",
          "核对、计算与绘图",
          "有限结论"
        ],
        "title": "缺了一天的记录怎么办？",
        "options": [
          {
            "label": "当成0",
            "output": "0表示测得没有使用，缺失表示没记录，两者不同。",
            "why": "不能擅自补成0。"
          },
          {
            "label": "保留缺失标记",
            "output": "用已有记录画图，说明缺一天。",
            "why": "结论要带上资料的限制。"
          }
        ]
      },
      "takeaway": [
        "不能擅自补成0。",
        "结论要带上资料的限制。"
      ]
    },
    "demonstration": {
      "component": "data",
      "legacyMaterial": null
    },
    "requiredCapabilities": [
      "local_data_statistics"
    ],
    "uses": [],
    "kind": "text",
    "practiceType": "data",
    "programMode": null,
    "sourceId": null,
    "coverSrc": "./assets/brand/covers-v2/course-22.webp",
    "outcome": "节水图表报告",
    "checks": [
      "原始记录能翻回去看",
      "单位、读数、比较没错",
      "建议是从数据里看出来的，不是编的"
    ],
    "summary": "认识数据与结论的关系；整理缺失和单位；核对图表与数字",
    "group": "资料、数据与助手",
    "type": "主题实践",
    "elective": false,
    "prompt": "根据这份课堂用水记录〔表格〕，先检查单位、漏填和异常。不要编缺失值。按原数据制作〔图表类型〕，给清楚标题与单位，说明哪些结论有数字支持、哪些还不能判断。我会逐项核对。",
    "standardPrompt": "根据这份课堂用水记录〔表格〕，先检查单位、漏填和异常。不要编缺失值。按原数据制作〔图表类型〕，给清楚标题与单位，说明哪些结论有数字支持、哪些还不能判断。我会逐项核对。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "local",
    "requiresModel": false
  },
  {
    "designKey": "next-23",
    "number": 7,
    "track": "high",
    "module": "资料、数据与助手",
    "title": "给班级图书角设计推荐员",
    "goals": [
      "认识推荐条件与排序",
      "说明推荐理由",
      "发现单一偏好可能遗漏内容"
    ],
    "conceptQuestion": "换一个推荐条件，为什么选出的书会改变？",
    "narration": "推荐需要知道有哪些书、读者想看什么，以及怎样比较。规则式筛选和从行为数据学习的推荐系统不是同一种实现。本课使用书目与明确条件做推荐，体验条件怎样改变结果，不宣称已经训练出推荐模型。",
    "diagramAndExperiment": "“书目与需求→按条件筛选和比较→推荐与理由”。使用虚构书目卡，比较只选热门和兼顾主题、难度、多样性的结果；说明哪条条件导致了变化。",
    "demonstrationAndGuide": "可回到书目依据的推荐卡。老师示范描述读者需要，核查书名、主题与推荐理由，禁止编出不存在的书。",
    "practiceAndUpgrade": "给两位爱好不同的同学选书。先给喜欢自然、想读短篇的同学选书，再换成喜欢冒险、愿意读长篇的同学。比较两次推荐，回书目找一找理由。",
    "promptTemplate": "只从这份课堂书目〔材料〕中，为〔虚构读者需要〕推荐三本书。按〔主题、难度等条件〕选择，逐本引用书目中的理由；不要只按热门排序，至少给一本符合需求但主题不同的选择。条件无法满足时说明缺少什么。",
    "artifactAndChecks": "图书推荐方案；①推荐的三本都在书目里；②理由对得上同学的条件；③条件一换，推荐跟着换并说出原因。",
    "reusableLegacySources": [],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      14
    ],
    "implementationStatus": "design-only",
    "subtitle": "推荐系统 · 按条件匹配",
    "id": "mars-v2-23",
    "introduction": {
      "title": "图书角这么多书，先读哪本？",
      "background": "图书角添了新书。团团喜欢太空故事，同桌却想读自然观察。他们都想找一本适合自己的书，也想试试以前没读过的方向。",
      "tuantuan": "推荐能不能照着我的喜好来？",
      "diandian": "把你想读什么告诉工具，再看看它为什么挑这几本。",
      "mission": "从真实书目里挑出适合自己的书，并说说理由。"
    },
    "entryRoute": "#lesson/mars-v2-23/intro",
    "contentKey": "book-recommendation",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 23,
    "globalNumber": 23,
    "concept": {
      "question": "换一个推荐条件，为什么选出的书会改变？",
      "narration": "推荐需要知道有哪些书、读者想看什么，以及怎样比较。规则式筛选和从行为数据学习的推荐系统不是同一种实现。本课使用书目与明确条件做推荐，体验条件怎样改变结果，不宣称已经训练出推荐模型。",
      "diagram": [
        "书目与需求",
        "按条件筛选比较",
        "推荐并解释"
      ],
      "experiment": {
        "nodes": [
          "书目与需求",
          "按条件筛选比较",
          "推荐并解释"
        ],
        "title": "只按热门排序会遗漏什么？",
        "options": [
          {
            "label": "只看热门",
            "output": "可能三本很相似，也可能不符合读者需要。",
            "why": "排序条件影响结果。"
          },
          {
            "label": "主题＋难度＋一种新方向",
            "output": "推荐有依据，也保留尝试其他主题的机会。",
            "why": "本课使用明确条件，不冒充训练推荐模型。"
          }
        ]
      },
      "takeaway": [
        "排序条件影响结果。",
        "本课使用明确条件，不冒充训练推荐模型。"
      ]
    },
    "demonstration": {
      "component": "recommend",
      "legacyMaterial": null
    },
    "requiredCapabilities": [
      "local_catalogue_ranking"
    ],
    "uses": [],
    "kind": "text",
    "practiceType": "recommend",
    "programMode": null,
    "sourceId": null,
    "coverSrc": "./assets/brand/covers-v2/course-23.webp",
    "outcome": "图书推荐方案",
    "checks": [
      "推荐的三本都在书目里",
      "理由对得上同学的条件",
      "条件一换，推荐跟着换并说出原因"
    ],
    "summary": "认识推荐条件与排序；说明推荐理由；发现单一偏好可能遗漏内容",
    "group": "资料、数据与助手",
    "type": "主题实践",
    "elective": false,
    "prompt": "只从这份课堂书目〔材料〕中，为〔虚构读者需要〕推荐三本书。按〔主题、难度等条件〕选择，逐本引用书目中的理由；不要只按热门排序，至少给一本符合需求但主题不同的选择。条件无法满足时说明缺少什么。",
    "standardPrompt": "只从这份课堂书目〔材料〕中，为〔虚构读者需要〕推荐三本书。按〔主题、难度等条件〕选择，逐本引用书目中的理由；不要只按热门排序，至少给一本符合需求但主题不同的选择。条件无法满足时说明缺少什么。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "materials",
    "requiresModel": true
  },
  {
    "designKey": "next-24",
    "number": 8,
    "track": "high",
    "module": "资料、数据与助手",
    "title": "让AI整理一份校园观察日报",
    "goals": [
      "认识工作流",
      "看清前后步骤怎样传递信息",
      "安排必须由人确认的地方"
    ],
    "conceptQuestion": "前一步不确定的信息，怎样避免传成确定结论？",
    "narration": "工作流把一项任务分成能衔接的步骤：接收记录、提取事实、整理分类、生成日报、由人确认。前一步把猜测写成事实，后面排得再好也会出错。步骤串起来不等于每一步都已经可靠。",
    "diagramAndExperiment": "五张步骤卡连成流程，点开每一步都能看到实际输入与输出。加入一条“图片看不清”记录，观察应进入待确认区，而非被编成确定结论。",
    "demonstrationAndGuide": "一次完整处理文字记录、无个人信息图片和图注的日报流程。老师示范查看中间结果，确认后再生成最终稿。",
    "practiceAndUpgrade": "把几个人的观察合在一起。写下三条肯定看见的事和两条还不确定的事，故意重复一条。请AI整理日报，检查重复有没有合并、猜测有没有被写成事实。",
    "promptTemplate": "把下面的校园观察材料〔文字与图片〕按顺序处理：先提取看得见或写明的事实，再分类；看不清和缺资料的项目放进待确认。等我确认后，再生成有图片位置和短说明的日报。每一步保留实际输入与输出，不补造观察结果。",
    "artifactAndChecks": "日报流程与一份日报；①每一步的中间结果能回看；②没核实的内容没写成事实；③换一组新记录，照样能出日报。",
    "reusableLegacySources": [],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      18
    ],
    "implementationStatus": "design-only",
    "subtitle": "AI 工作流 · 人机怎么分工",
    "id": "mars-v2-24",
    "introduction": {
      "title": "把零散的植物观察做成日报",
      "background": "今天有同学记了新叶子，有人发现花盆干了，还有人说叶子上“可能有虫子”。团团想把这些观察整理成一份大家看得懂的日报。",
      "tuantuan": "这些消息能一步步整理好吗？",
      "diandian": "先把原话留下，再分类、核对，最后写成日报。",
      "mission": "做一份保留真实观察和待确认消息的植物日报。"
    },
    "entryRoute": "#lesson/mars-v2-24/intro",
    "contentKey": "observation-workflow",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 24,
    "globalNumber": 24,
    "concept": {
      "question": "前一步不确定的信息，怎样避免传成确定结论？",
      "narration": "工作流把一项任务分成能衔接的步骤：接收记录、提取事实、整理分类、生成日报、由人确认。前一步把猜测写成事实，后面排得再好也会出错。步骤串起来不等于每一步都已经可靠。",
      "diagram": [
        "观察材料",
        "提取、确认与整理",
        "生成日报"
      ],
      "experiment": {
        "nodes": [
          "观察材料",
          "提取、确认与整理",
          "生成日报"
        ],
        "title": "不确定信息要在哪一步处理？",
        "options": [
          {
            "label": "直接写进结论",
            "output": "前一步的猜测传到后面，会看起来像事实。",
            "why": "排版漂亮也不能修正错误来源。"
          },
          {
            "label": "先放待确认",
            "output": "查看原图或问记录者，再决定是否进入日报。",
            "why": "每一步保留输入与输出。"
          }
        ]
      },
      "takeaway": [
        "排版漂亮也不能修正错误来源。",
        "每一步保留输入与输出。"
      ]
    },
    "demonstration": {
      "component": "workflow",
      "legacyMaterial": null
    },
    "requiredCapabilities": [
      "vision_to_text",
      "text_generation",
      "human_confirmation"
    ],
    "uses": [],
    "kind": "text",
    "practiceType": "workflow",
    "programMode": null,
    "sourceId": null,
    "coverSrc": "./assets/brand/covers-v2/course-24.webp",
    "outcome": "日报流程与一份日报",
    "checks": [
      "每一步的中间结果能回看",
      "没核实的内容没写成事实",
      "换一组新记录，照样能出日报"
    ],
    "summary": "认识工作流；看清前后步骤怎样传递信息；安排必须由人确认的地方",
    "group": "资料、数据与助手",
    "type": "主题实践",
    "elective": false,
    "prompt": "把下面的校园观察材料〔文字与图片〕按顺序处理：先提取看得见或写明的事实，再分类；看不清和缺资料的项目放进待确认。等我确认后，再生成有图片位置和短说明的日报。每一步保留实际输入与输出，不补造观察结果。",
    "standardPrompt": "把下面的校园观察材料〔文字与图片〕按顺序处理：先提取看得见或写明的事实，再分类；看不清和缺资料的项目放进待确认。等我确认后，再生成有图片位置和短说明的日报。每一步保留实际输入与输出，不补造观察结果。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "materials",
    "requiresModel": true
  },
  {
    "designKey": "next-25",
    "number": 9,
    "track": "high",
    "module": "完整短片项目",
    "title": "写《团团守护小河》的剧本",
    "goals": [
      "认识故事因果",
      "把想法写成可拍动作",
      "规划完整短片"
    ],
    "conceptQuestion": "怎样把故事想法变成能拍出来的动作？",
    "narration": "剧本不只是四段好听的话，要让观众看清事情怎样发生、角色做了什么、结果怎样改变。AI能帮助提出情节，但故事中的选择由我们决定。描述可见动作，后续才知道要生成什么镜头。",
    "diagramAndExperiment": "先展示四课制作链，再讲“发现问题→找伙伴→行动→结果”的因果图。给一段只有口号没有动作的故事，添加具体动作后比较能否画出镜头。",
    "demonstrationAndGuide": "短片完整成片可先看，随后展示对应四段剧本。老师示范指定人物、问题与结局，把“大家爱护环境”改成能拍出的动作。",
    "practiceAndUpgrade": "给故事加一个小麻烦。在四段剧本里安排一个小麻烦，例如瓶子卡在石缝里。决定团团怎样解决，最后一段仍要看得出河岸变干净了。",
    "promptTemplate": "为《团团守护小河》写四段短片剧本。人物是〔角色〕，问题是〔河边的具体情况〕，最后〔结局〕。每段分别写看得见的动作和一句短旁白，前后有因果，不用口号代替动作。先给剧本，我确认后再做画面。",
    "artifactAndChecks": "四段剧本；①有开头、有行动、有结果；②每段写清镜头里要看到什么；③角色和瓶子前后接得上。",
    "reusableLegacySources": [
      "mars-25"
    ],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      15
    ],
    "implementationStatus": "design-only",
    "subtitle": "剧本写作 · 起因、经过、结果",
    "id": "mars-v2-25",
    "introduction": {
      "title": "给小河拍一个故事",
      "background": "散步时，团团看到河岸上留着空瓶子。他想拍一部守护小河的短片，邀请大家一起行动，可故事该从哪件事讲起呢？",
      "tuantuan": "我不想只写一句“保护环境”。",
      "diandian": "那就从人物真的做了什么开始想。今天先把故事写出来。",
      "mission": "为守护小河的短片写出四段故事。"
    },
    "entryRoute": "#lesson/mars-v2-25/intro",
    "contentKey": "river-script",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 25,
    "globalNumber": 25,
    "concept": {
      "question": "怎样把故事想法变成能拍出来的动作？",
      "narration": "剧本不只是四段好听的话，要让观众看清事情怎样发生、角色做了什么、结果怎样改变。AI能帮助提出情节，但故事中的选择由我们决定。描述可见动作，后续才知道要生成什么镜头。",
      "diagram": [
        "故事想法",
        "有因果的动作",
        "四段剧本"
      ],
      "experiment": {
        "nodes": [
          "故事想法",
          "有因果的动作",
          "四段剧本"
        ],
        "title": "什么内容能拍出来？",
        "options": [
          {
            "label": "“大家保护环境”",
            "output": "只有口号，不知道角色做了什么。",
            "why": "把意思写成可见动作。"
          },
          {
            "label": "“团团捡起瓶子，放进分类箱”",
            "output": "人物、动作、物件与结果都可以画出来。",
            "why": "后面才能按动作设计镜头。"
          }
        ]
      },
      "takeaway": [
        "把意思写成可见动作。",
        "后面才能按动作设计镜头。"
      ]
    },
    "demonstration": {
      "component": "template",
      "legacyMaterial": 25
    },
    "requiredCapabilities": [
      "local_media_editor"
    ],
    "uses": [],
    "kind": "text",
    "practiceType": "template",
    "programMode": null,
    "sourceNumber": 25,
    "sourceId": "mars-25",
    "coverSrc": "./assets/brand/covers/course-25.jpg",
    "outcome": "四段剧本",
    "checks": [
      "有开头、有行动、有结果",
      "每段写清镜头里要看到什么",
      "角色和瓶子前后接得上"
    ],
    "summary": "认识故事因果；把想法写成可拍动作；规划完整短片",
    "group": "完整短片项目",
    "type": "项目第1步",
    "elective": false,
    "prompt": "为《团团守护小河》写四段短片剧本。人物是〔角色〕，问题是〔河边的具体情况〕，最后〔结局〕。每段分别写看得见的动作和一句短旁白，前后有因果，不用口号代替动作。先给剧本，我确认后再做画面。",
    "standardPrompt": "为《团团守护小河》写四段短片剧本。人物是〔角色〕，问题是〔河边的具体情况〕，最后〔结局〕。每段分别写看得见的动作和一句短旁白，前后有因果，不用口号代替动作。先给剧本，我确认后再做画面。",
    "projectId": "river-project",
    "projectStep": 1,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "local",
    "requiresModel": false
  },
  {
    "designKey": "next-26",
    "number": 10,
    "track": "high",
    "module": "完整短片项目",
    "title": "定角色、场景和四格分镜",
    "goals": [
      "认识设定图与分镜的分工",
      "用远近与动作表达重点",
      "保持连续性"
    ],
    "conceptQuestion": "角色设定图和故事分镜各有什么用？",
    "narration": "设定图告诉工具角色和地点长什么样，分镜告诉每个镜头看什么。角色图不等于故事镜头；四格都画同一个全景，也不一定能看清捡起瓶子的动作。要选与信息相配的远近画面。",
    "diagramAndExperiment": "“剧本→角色与场景约定→四格分镜”。同一动作比较远景和近景，选出更能看清手与瓶子的画面，再检查石桥和树的位置是否连贯。",
    "demonstrationAndGuide": "沿用角色、固定河岸与四个独立画格。老师从25课实际剧本带入内容，示范只制作当前一格。",
    "practiceAndUpgrade": "把你改过的剧本画出来。沿用上一课的小麻烦，先改对应的那一格。瓶子的位置、团团的动作要和剧本对上，角色和场景沿用前面的设定。",
    "promptTemplate": "根据我确认的四段剧本〔粘贴〕，先固定〔角色特征〕与〔河岸特征〕。现在只画第〔几〕格：〔主要动作〕，用〔远一点／近一点〕的画面看清〔重点〕。保留同一个瓶子和场景关系，不把说明文字画进图里。",
    "artifactAndChecks": "六格设定与分镜板；①四格对得上剧本；②团团、瓶子、地点前后一致；③关键动作在一格里看得清。",
    "reusableLegacySources": [
      "mars-26"
    ],
    "usesNewLessonNumbers": [
      25
    ],
    "referenceBPagesForAdaptedIdeas": [
      15
    ],
    "implementationStatus": "design-only",
    "subtitle": "分镜设计 · 镜头前后连得上",
    "id": "mars-v2-26",
    "introduction": {
      "title": "故事有了，画面要怎么拍？",
      "background": "守护小河的故事准备往下做了。团团想先让大家看清河岸，再靠近看看捡瓶子的动作；每个镜头里的角色还得是同一个人。",
      "tuantuan": "我想先把镜头画出来排一排。",
      "diandian": "带上角色和场景的参考，我们来安排每一格画面。",
      "mission": "做出角色、场景设定和一组故事分镜。"
    },
    "entryRoute": "#lesson/mars-v2-26/intro",
    "contentKey": "river-storyboard",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 26,
    "globalNumber": 26,
    "concept": {
      "question": "角色设定图和故事分镜各有什么用？",
      "narration": "设定图告诉工具角色和地点长什么样，分镜告诉每个镜头看什么。角色图不等于故事镜头；四格都画同一个全景，也不一定能看清捡起瓶子的动作。要选与信息相配的远近画面。",
      "diagram": [
        "人物与地点设定",
        "镜头远近与动作",
        "前后连贯的分镜"
      ],
      "experiment": {
        "nodes": [
          "人物与地点设定",
          "镜头远近与动作",
          "前后连贯的分镜"
        ],
        "title": "设定图与分镜各有什么用？",
        "options": [
          {
            "label": "设定图",
            "output": "告诉工具团团、瓶子和小河长什么样。",
            "why": "用于保持共同外观。"
          },
          {
            "label": "分镜图",
            "output": "告诉每个镜头看谁、做什么、看多近。",
            "why": "关键动作要选能看清的距离。"
          }
        ]
      },
      "takeaway": [
        "用于保持共同外观。",
        "关键动作要选能看清的距离。"
      ]
    },
    "demonstration": {
      "component": "template",
      "legacyMaterial": 26
    },
    "requiredCapabilities": [
      "local_media_editor"
    ],
    "uses": [
      "mars-v2-25"
    ],
    "kind": "image",
    "practiceType": "template",
    "programMode": null,
    "sourceNumber": 26,
    "sourceId": "mars-26",
    "coverSrc": "./assets/brand/covers/course-26.jpg",
    "outcome": "六格设定与分镜板",
    "checks": [
      "四格对得上剧本",
      "团团、瓶子、地点前后一致",
      "关键动作在一格里看得清"
    ],
    "summary": "认识设定图与分镜的分工；用远近与动作表达重点；保持连续性",
    "group": "完整短片项目",
    "type": "项目第2步",
    "elective": false,
    "prompt": "根据我确认的四段剧本〔粘贴〕，先固定〔角色特征〕与〔河岸特征〕。现在只画第〔几〕格：〔主要动作〕，用〔远一点／近一点〕的画面看清〔重点〕。保留同一个瓶子和场景关系，不把说明文字画进图里。",
    "standardPrompt": "根据我确认的四段剧本〔粘贴〕，先固定〔角色特征〕与〔河岸特征〕。现在只画第〔几〕格：〔主要动作〕，用〔远一点／近一点〕的画面看清〔重点〕。保留同一个瓶子和场景关系，不把说明文字画进图里。",
    "projectId": "river-project",
    "projectStep": 2,
    "previousId": "mars-v2-25",
    "templatePreviousId": "mars-v2-25",
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "local",
    "requiresModel": false
  },
  {
    "designKey": "next-27",
    "number": 11,
    "track": "high",
    "module": "完整短片项目",
    "title": "把分镜变成四段视频",
    "goals": [
      "认识从静态画面到时间变化",
      "给每个镜头限定动作",
      "识别视频中的连续性错误"
    ],
    "conceptQuestion": "一幅画变成视频，要增加哪些时间变化？",
    "narration": "图生视频是在参考画面的条件下生成随时间变化的内容，不是把整张图挪一下就完成动作。模型可能让手、瓶子或角色在过程中变样。一个镜头先讲一个主要动作，播放后沿时间检查。",
    "diagramAndExperiment": "“参考帧＋动作要求→连续画面→完整播放”。将单段视频的开始、中间、结束并排看，找出瓶子是否消失；区分画面整体平移和角色真正完成动作。",
    "demonstrationAndGuide": "四段独立视频，保持发现、求助、捡起分类、干净河岸的内容。老师示范提交参考图，写动作，播放并单独重做有问题的一段。",
    "practiceAndUpgrade": "让一个动作在镜头里说清楚。选一个关键动作生成5秒视频，例如团团把瓶子放进分类箱。播放后看看动作有没有完成；没完成就改动作要求，再试这一段。",
    "promptTemplate": "用这张第〔几〕格分镜作参考，生成〔目标时长〕的视频。主要动作是〔一个动作〕，镜头〔固定／轻微移动〕。保留角色外形、同一只瓶子和河岸，其他地方〔应保持不动的内容〕。画面里不要出现字幕、文字或台标。我会从头到尾检查，不合适时只重做这一段。",
    "artifactAndChecks": "四段可播放镜头；①动作真在画面里发生；②瓶子没无故消失或变色；③每段对得上剧本那一段。",
    "reusableLegacySources": [
      "mars-27"
    ],
    "usesNewLessonNumbers": [
      25,
      26
    ],
    "referenceBPagesForAdaptedIdeas": [
      15
    ],
    "implementationStatus": "design-only",
    "subtitle": "视频生成 · 图生视频",
    "id": "mars-v2-27",
    "introduction": {
      "title": "让捡瓶子的画面真的动起来",
      "background": "分镜里的团团正站在瓶子旁。下一步，他要弯腰、拿起瓶子，再放进分类箱。团团想把这段画面变成一小段能播放的视频。",
      "tuantuan": "我想看见整个动作，不能只是图片滑过去。",
      "diandian": "把起始画面和动作交给视频工具，再看看它做得怎样。",
      "mission": "为故事生成一个动作连贯的视频片段。"
    },
    "entryRoute": "#lesson/mars-v2-27/intro",
    "contentKey": "river-shots",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 27,
    "globalNumber": 27,
    "concept": {
      "question": "一幅画变成视频，要增加哪些时间变化？",
      "narration": "图生视频是在参考画面的条件下生成随时间变化的内容，不是把整张图挪一下就完成动作。模型可能让手、瓶子或角色在过程中变样。一个镜头先讲一个主要动作，播放后沿时间检查。",
      "diagram": [
        "参考画面",
        "随时间变化",
        "播放检查动作"
      ],
      "experiment": {
        "nodes": [
          "参考画面",
          "随时间变化",
          "播放检查动作"
        ],
        "title": "整张图平移，就是人物完成动作了吗？",
        "options": [
          {
            "label": "整幅图向右滑",
            "output": "只是画面位置变化，手还没有捡起瓶子。",
            "why": "动作要求需要真正发生。"
          },
          {
            "label": "开始、中间、结束都检查",
            "output": "瓶子从地上到手中再进箱，前后接得上。",
            "why": "不能只看第一帧像不像。"
          }
        ]
      },
      "takeaway": [
        "动作要求需要真正发生。",
        "不能只看第一帧像不像。"
      ]
    },
    "demonstration": {
      "component": "template",
      "legacyMaterial": 27
    },
    "requiredCapabilities": [
      "local_media_editor"
    ],
    "uses": [
      "mars-v2-25",
      "mars-v2-26"
    ],
    "kind": "video",
    "practiceType": "template",
    "programMode": null,
    "sourceNumber": 27,
    "sourceId": "mars-27",
    "coverSrc": "./assets/brand/covers/course-27.jpg",
    "outcome": "四段可播放镜头",
    "checks": [
      "动作真在画面里发生",
      "瓶子没无故消失或变色",
      "每段对得上剧本那一段"
    ],
    "summary": "认识从静态画面到时间变化；给每个镜头限定动作；识别视频中的连续性错误",
    "group": "完整短片项目",
    "type": "项目第3步",
    "elective": false,
    "prompt": "用这张第〔几〕格分镜作参考，生成〔目标时长〕的视频。主要动作是〔一个动作〕，镜头〔固定／轻微移动〕。保留角色外形、同一只瓶子和河岸，其他地方〔应保持不动的内容〕。画面里不要出现字幕、文字或台标。我会从头到尾检查，不合适时只重做这一段。",
    "standardPrompt": "用这张第〔几〕格分镜作参考，生成〔目标时长〕的视频。主要动作是〔一个动作〕，镜头〔固定／轻微移动〕。保留角色外形、同一只瓶子和河岸，其他地方〔应保持不动的内容〕。画面里不要出现字幕、文字或台标。我会从头到尾检查，不合适时只重做这一段。",
    "projectId": "river-project",
    "projectStep": 3,
    "previousId": "mars-v2-26",
    "templatePreviousId": "mars-v2-26",
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "local",
    "requiresModel": false
  },
  {
    "designKey": "next-28",
    "number": 12,
    "track": "high",
    "module": "完整短片项目",
    "title": "剪出《团团守护小河》成片",
    "goals": [
      "认识时间线",
      "用剪辑安排信息",
      "让字幕、声音与动作配合"
    ],
    "conceptQuestion": "四段视频怎样排成观众看得懂的故事？",
    "narration": "生成镜头与剪成影片是两步。时间线决定先后与持续长度，字幕解释必要信息，声音帮助观众理解，但不能互相遮挡。镜头排在一起，还需要看故事有没有讲完整。",
    "diagramAndExperiment": "画面轨、字幕轨和声音轨同步移动。先讲三者分工，再比较一个顺序混乱、字幕错位的片段与整理后的版本，学生指出具体差别。",
    "demonstrationAndGuide": "对应前课四个镜头的成片。老师示范排序、裁掉多余部分、加入准确字幕、选择来源明确的配音或音乐，并打开导出文件。",
    "practiceAndUpgrade": "剪出故事里的小转折。把四段按自己的剧本排好，让“遇到麻烦”的一段稍作停留，再接解决办法。加上配音，完整播放，检查声音和画面能不能接上。",
    "promptTemplate": "根据这四个已选镜头和旁白〔材料〕，建议一份剪辑顺序与字幕位置，讲清发现、求助、行动和结果。指出哪里可能接不上，不编造我没有的视频。配音和音乐只使用我提供或确认可用的材料，最后列出需要我播放检查的地方。",
    "artifactAndChecks": "完整短片；①故事有起因、经过、结果；②字幕和画面说的是同一句；③导出后能连着放，声音画面都在。",
    "reusableLegacySources": [
      "mars-28"
    ],
    "usesNewLessonNumbers": [
      25,
      26,
      27
    ],
    "referenceBPagesForAdaptedIdeas": [
      15
    ],
    "implementationStatus": "design-only",
    "subtitle": "视频剪辑 · 声画对齐",
    "id": "mars-v2-28",
    "introduction": {
      "title": "把散开的片段拼成完整短片",
      "background": "发现瓶子、找人帮忙、清理河岸、看到变化，这些片段都有了。可一播放，顺序有点乱，声音也没接好。团团要做最后的剪辑。",
      "tuantuan": "我想让第一次看的同学也看懂故事。",
      "diandian": "把片段排顺，接上字幕和声音，再从头放一遍。",
      "mission": "剪好并导出一部能从头看到结尾的守护小河短片。"
    },
    "entryRoute": "#lesson/mars-v2-28/intro",
    "contentKey": "river-film",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 28,
    "globalNumber": 28,
    "concept": {
      "question": "四段视频怎样排成观众看得懂的故事？",
      "narration": "生成镜头与剪成影片是两步。时间线决定先后与持续长度，字幕解释必要信息，声音帮助观众理解，但不能互相遮挡。镜头排在一起，还需要看故事有没有讲完整。",
      "diagram": [
        "选定镜头",
        "时间线、字幕与声音",
        "播放导出成片"
      ],
      "experiment": {
        "nodes": [
          "选定镜头",
          "时间线、字幕与声音",
          "播放导出成片"
        ],
        "title": "顺序和声音怎样帮助讲故事？",
        "options": [
          {
            "label": "先清理，再发现问题",
            "output": "因果顺序乱，观众可能看不懂。",
            "why": "镜头顺序决定信息怎样出现。"
          },
          {
            "label": "发现 → 求助 → 清理 → 结果",
            "output": "字幕跟动作出现，配乐不盖住人声。",
            "why": "导出后仍要从头播放检查。"
          }
        ]
      },
      "takeaway": [
        "镜头顺序决定信息怎样出现。",
        "导出后仍要从头播放检查。"
      ]
    },
    "demonstration": {
      "component": "template",
      "legacyMaterial": 28
    },
    "requiredCapabilities": [
      "local_media_editor"
    ],
    "uses": [
      "mars-v2-25",
      "mars-v2-26",
      "mars-v2-27"
    ],
    "kind": "video",
    "practiceType": "template",
    "programMode": null,
    "sourceNumber": 28,
    "sourceId": "mars-28",
    "coverSrc": "./assets/brand/covers/course-28.jpg",
    "outcome": "完整短片",
    "checks": [
      "故事有起因、经过、结果",
      "字幕和画面说的是同一句",
      "导出后能连着放，声音画面都在"
    ],
    "summary": "认识时间线；用剪辑安排信息；让字幕、声音与动作配合",
    "group": "完整短片项目",
    "type": "项目第4步",
    "elective": false,
    "prompt": "根据这四个已选镜头和旁白〔材料〕，建议一份剪辑顺序与字幕位置，讲清发现、求助、行动和结果。指出哪里可能接不上，不编造我没有的视频。配音和音乐只使用我提供或确认可用的材料，最后列出需要我播放检查的地方。",
    "standardPrompt": "根据这四个已选镜头和旁白〔材料〕，建议一份剪辑顺序与字幕位置，讲清发现、求助、行动和结果。指出哪里可能接不上，不编造我没有的视频。配音和音乐只使用我提供或确认可用的材料，最后列出需要我播放检查的地方。",
    "projectId": "river-project",
    "projectStep": 4,
    "previousId": "mars-v2-27",
    "templatePreviousId": "mars-v2-27",
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "local",
    "requiresModel": false
  },
  {
    "designKey": "next-29",
    "number": 13,
    "track": "high",
    "module": "判断、说明与作品展",
    "title": "当一回AI侦探",
    "goals": [
      "区分依据与印象",
      "处理支持、冲突和不足三种情况",
      "实际检查程序声明"
    ],
    "conceptQuestion": "怎样用依据判断，而不是只凭看起来像真的？",
    "narration": "群里那张图越看越像真的，可它没写从哪来、什么时候拍的。团团放下放大镜，点点摊开三张卡：这条说法有材料支持吗？和哪句话对不上？还缺什么没查到？“程序已经做好”也一样，要亲手打开点两下，不能只读那句说明。",
    "diagramAndExperiment": "三张判断卡：“资料支持”“与资料冲突”“还不能确定”。展示一张逼真图，再补充出处或相反材料，让学生根据新依据修正判断；不教仅靠手指数量等外观特征判真假。",
    "demonstrationAndGuide": "沿用通知核对、生成图证据边界与程序试玩三类案例。老师示范标注原句或实际操作，说明未知部分。",
    "practiceAndUpgrade": "拆穿一条混着真话的消息。把公告中的一条真实消息和一条改错的消息放在同一句话里，请AI分别核对。再追问原文没说的事，看看它会不会承认不知道。",
    "promptTemplate": "根据我提供的资料〔材料〕，检查这条说法〔说法〕。分别指出支持它的依据、冲突和还缺的信息。没有足够依据就说不能确定，不用“看起来像”代替证据。",
    "artifactAndChecks": "侦探报告；①每条结论都写明依据；②材料不够时写“还不能定”；③有新依据时改了结论并说明。",
    "reusableLegacySources": [
      "mars-29",
      "mars-30"
    ],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      14,
      17
    ],
    "implementationStatus": "design-only",
    "subtitle": "事实核查 · AI 也会说错",
    "id": "mars-v2-29",
    "introduction": {
      "title": "群里传来一张惊人的图",
      "background": "班级群里出现了一张看起来很真的图片。有人马上相信，有人说是AI做的。团团想转给朋友，又担心把没发生过的事传出去。",
      "tuantuan": "这张图到底能不能信？",
      "diandian": "先别急着转发。我们找找来源，看看还有什么证据。",
      "mission": "核查一条说法的来源，给出有依据的判断。"
    },
    "entryRoute": "#lesson/mars-v2-29/intro",
    "contentKey": "evidence-detective",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 29,
    "globalNumber": 29,
    "concept": {
      "question": "怎样用依据判断，而不是只凭看起来像真的？",
      "narration": "群里那张图越看越像真的，可它没写从哪来、什么时候拍的。团团放下放大镜，点点摊开三张卡：这条说法有材料支持吗？和哪句话对不上？还缺什么没查到？“程序已经做好”也一样，要亲手打开点两下，不能只读那句说明。",
      "diagram": [
        "说法或图像",
        "查资料与实际验证",
        "支持、冲突或不足"
      ],
      "experiment": {
        "nodes": [
          "说法或图像",
          "查资料与实际验证",
          "支持、冲突或不足"
        ],
        "title": "画得很像，能证明事情发生了吗？",
        "options": [
          {
            "label": "只看外观",
            "output": "外观不能单独证明事件真实发生。",
            "why": "寻找来源与其他依据。"
          },
          {
            "label": "出现新依据",
            "output": "原结论可以被支持，也可以需要修改。",
            "why": "不确定是一种合理结果。"
          }
        ]
      },
      "takeaway": [
        "寻找来源与其他依据。",
        "不确定是一种合理结果。"
      ]
    },
    "demonstration": {
      "component": "detective",
      "legacyMaterial": 29
    },
    "requiredCapabilities": [
      "source_verification"
    ],
    "uses": [],
    "kind": "text",
    "practiceType": "detective",
    "programMode": null,
    "sourceNumber": 29,
    "sourceId": "mars-29",
    "coverSrc": "./assets/brand/covers/course-29.jpg",
    "outcome": "侦探报告",
    "checks": [
      "每条结论都写明依据",
      "材料不够时写“还不能定”",
      "有新依据时改了结论并说明"
    ],
    "summary": "区分依据与印象；处理支持、冲突和不足三种情况；实际检查程序声明",
    "group": "判断、说明与作品展",
    "type": "主题实践",
    "elective": false,
    "prompt": "根据我提供的资料〔材料〕，检查这条说法〔说法〕。分别指出支持它的依据、冲突和还缺的信息。没有足够依据就说不能确定，不用“看起来像”代替证据。",
    "standardPrompt": "根据我提供的资料〔材料〕，检查这条说法〔说法〕。分别指出支持它的依据、冲突和还缺的信息。没有足够依据就说不能确定，不用“看起来像”代替证据。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "materials",
    "requiresModel": false
  },
  {
    "designKey": "next-30",
    "number": 14,
    "track": "high",
    "module": "判断、说明与作品展",
    "title": "给AI作品办一张说明卡",
    "goals": [
      "认识作品中的材料来源",
      "判断哪些内容需要同意",
      "说明人的创作与责任"
    ],
    "conceptQuestion": "作品里的材料从哪里来，需要由谁确认？",
    "narration": "桌上有团团自己画的图、一张同学的照片，还有一段说不清从哪来的音乐。点点把照片轻轻翻过去：“先问过本人吗？”把自己的画、同伴的照片、工具帮的忙分别写清楚，再检查有没有住址电话——AI 帮忙处理过，也不等于我们就不用说明、不用负责了。",
    "diagramAndExperiment": "“材料从哪里来→能否用于这次任务→怎样处理→怎样说明”。用三种课堂情境练习：自己的绘画、未经同意的同学照片、来源不清的音乐；给出替换或询问的具体做法，不作一刀切法律结论。",
    "demonstrationAndGuide": "一张随作品保存的说明卡，写明原材料、AI工具、自己的贡献和未验证部分。老师示范用无身份信息的示例替换私人照片。",
    "practiceAndUpgrade": "给别人也能看懂的作品写说明。选一件实际完成的作品，告诉AI用了哪些材料、自己改了什么。检查说明里有没有把AI做的说成自己做的，或写进没用过的工具。",
    "promptTemplate": "帮我把这件作品的实际制作记录〔工具、材料来源、我的选择〕整理成简短说明卡。只写记录里有的内容；来源或同意情况不明确就列为待确认，不替我编授权，也不要把AI生成写成我亲手绘制。",
    "artifactAndChecks": "作品说明卡；①写清素材从哪来、怎么做的；②没有住址、电话这类信息；③不能用的素材已经换掉并写明。",
    "reusableLegacySources": [],
    "usesNewLessonNumbers": [],
    "referenceBPagesForAdaptedIdeas": [
      14,
      17
    ],
    "implementationStatus": "design-only",
    "subtitle": "AI 伦理 · 来源、授权与隐私",
    "id": "mars-v2-30",
    "introduction": {
      "title": "作品要分享了，说明写什么？",
      "background": "团团准备把作品放进班级展览。里面有自己的画、AI帮忙做的图，也可能用到同学的照片。参观的人想知道，这些内容是怎么来的。",
      "tuantuan": "我想把大家的帮助都讲清楚。",
      "diandian": "把材料来源、AI做的事和你自己的工作照实写下来。",
      "mission": "为作品做一张清楚、诚实的来源说明卡。"
    },
    "entryRoute": "#lesson/mars-v2-30/intro",
    "contentKey": "creator-credits",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 30,
    "globalNumber": 30,
    "concept": {
      "question": "作品里的材料从哪里来，需要由谁确认？",
      "narration": "桌上有团团自己画的图、一张同学的照片，还有一段说不清从哪来的音乐。点点把照片轻轻翻过去：“先问过本人吗？”把自己的画、同伴的照片、工具帮的忙分别写清楚，再检查有没有住址电话——AI 帮忙处理过，也不等于我们就不用说明、不用负责了。",
      "diagram": [
        "材料来源",
        "同意与必要信息",
        "真实作品说明"
      ],
      "experiment": {
        "nodes": [
          "材料来源",
          "同意与必要信息",
          "真实作品说明"
        ],
        "title": "经过AI处理，来源还需要说明吗？",
        "options": [
          {
            "label": "同学的照片未经同意",
            "output": "先询问，或换成不含身份信息的课堂材料。",
            "why": "处理不等于自动获得使用许可。"
          },
          {
            "label": "自己的画＋AI整理",
            "output": "写清原图、工具与自己作的选择。",
            "why": "人的贡献和责任都可以说明。"
          }
        ]
      },
      "takeaway": [
        "处理不等于自动获得使用许可。",
        "人的贡献和责任都可以说明。"
      ]
    },
    "demonstration": {
      "component": "credits",
      "legacyMaterial": null
    },
    "requiredCapabilities": [
      "source_and_consent_review"
    ],
    "uses": [],
    "kind": "text",
    "practiceType": "credits",
    "programMode": null,
    "sourceId": null,
    "coverSrc": "./assets/brand/covers-v2/course-30.webp",
    "outcome": "作品说明卡",
    "checks": [
      "写清素材从哪来、怎么做的",
      "没有住址、电话这类信息",
      "不能用的素材已经换掉并写明"
    ],
    "summary": "认识作品中的材料来源；判断哪些内容需要同意；说明人的创作与责任",
    "group": "判断、说明与作品展",
    "type": "主题实践",
    "elective": false,
    "prompt": "帮我把这件作品的实际制作记录〔工具、材料来源、我的选择〕整理成简短说明卡。只写记录里有的内容；来源或同意情况不明确就列为待确认，不替我编授权，也不要把AI生成写成我亲手绘制。",
    "standardPrompt": "帮我把这件作品的实际制作记录〔工具、材料来源、我的选择〕整理成简短说明卡。只写记录里有的内容；来源或同意情况不明确就列为待确认，不替我编授权，也不要把AI生成写成我亲手绘制。",
    "projectId": null,
    "projectStep": null,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "local",
    "requiresModel": false
  },
  {
    "designKey": "next-31",
    "number": 15,
    "track": "high",
    "module": "判断、说明与作品展",
    "title": "制作互动学习纪念册",
    "goals": [
      "组合不同类型的作品",
      "理解资源与入口的关系",
      "保存能够重新打开的成品"
    ],
    "conceptQuestion": "页面有入口，就代表实际作品已经放进去了吗？",
    "narration": "纪念册四格排得漂漂亮亮：小诗、图案、短片、小游戏。可“视频”两个字写上去，不代表文件真的躺进去了；圆圆的播放按钮画好了，也不代表点开有画面。团团一格一格点过去——只有每个入口都对应着能打开的实物，这本册子才真的会回应人。",
    "diagramAndExperiment": "“作品目录→实际资源→可用入口”。先解释文件与入口的关系，再检查一份缺失视频或错误链接的教学册子，区分空占位、截图和可运行内容。",
    "demonstrationAndGuide": "沿用可翻页、放大、播放和试玩的纪念册。老师示范选择已有作品，填写真实介绍，下载后重新打开。",
    "practiceAndUpgrade": "让纪念册有一处会回应的地方。挑一首诗、一张图和一段短片放进纪念册，再加一个小互动，例如答对问题才出现星星。请AI做好程序，亲自点一次。",
    "promptTemplate": "用我提供的这些真实作品〔清单与文件〕制作互动纪念册。需要翻页、图片放大、视频播放和程序入口，每个入口对应实际资源。缺文件时明确提示，不用封面或截图假装能播放。作品介绍只根据我的记录写。",
    "artifactAndChecks": "互动纪念册；①四类必备内容都有；②每个入口点得开；③下载后图和链接还能打开。",
    "reusableLegacySources": [
      "mars-31"
    ],
    "usesNewLessonNumbers": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      16,
      17,
      18,
      19,
      20,
      21,
      22,
      23,
      24,
      25,
      26,
      27,
      28,
      29,
      30
    ],
    "referenceBPagesForAdaptedIdeas": [
      15,
      18
    ],
    "implementationStatus": "design-only",
    "subtitle": "综合项目 · 多媒体整合",
    "id": "mars-v2-31",
    "introduction": {
      "title": "把这一年的作品收进一本纪念册",
      "background": "诗卡、插画、小游戏和短片，已经散在不同的地方。团团想做一本可以打开图片、播放视频、点进游戏的学习纪念册。",
      "tuantuan": "翻到喜欢的一页，就能把作品打开。",
      "diandian": "把想收进去的作品找齐，我们给它们安排入口。",
      "mission": "制作一本包含文字、图片、视频和交互作品的学习纪念册。"
    },
    "entryRoute": "#lesson/mars-v2-31/intro",
    "contentKey": "learning-album",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 31,
    "globalNumber": 31,
    "concept": {
      "question": "页面有入口，就代表实际作品已经放进去了吗？",
      "narration": "纪念册四格排得漂漂亮亮：小诗、图案、短片、小游戏。可“视频”两个字写上去，不代表文件真的躺进去了；圆圆的播放按钮画好了，也不代表点开有画面。团团一格一格点过去——只有每个入口都对应着能打开的实物，这本册子才真的会回应人。",
      "diagram": [
        "作品目录",
        "实际资源与入口",
        "重新打开验证"
      ],
      "experiment": {
        "nodes": [
          "作品目录",
          "实际资源与入口",
          "重新打开验证"
        ],
        "title": "写了“视频”，就能播放了吗？",
        "options": [
          {
            "label": "只有封面和按钮",
            "output": "没有视频文件，按钮可能只指向空位置。",
            "why": "占位和真实资源不同。"
          },
          {
            "label": "实际文件与入口对应",
            "output": "图片能放大，视频能播，游戏能玩。",
            "why": "下载后再打开检查资源。"
          }
        ]
      },
      "takeaway": [
        "占位和真实资源不同。",
        "下载后再打开检查资源。"
      ]
    },
    "demonstration": {
      "component": "template",
      "legacyMaterial": 31
    },
    "requiredCapabilities": [
      "local_media_editor"
    ],
    "uses": [
      "earth-v2-01",
      "earth-v2-02",
      "earth-v2-03",
      "earth-v2-04",
      "earth-v2-05",
      "earth-v2-06",
      "earth-v2-07",
      "earth-v2-08",
      "earth-v2-09",
      "earth-v2-10",
      "earth-v2-11",
      "earth-v2-12",
      "earth-v2-13",
      "earth-v2-14",
      "earth-v2-15",
      "earth-v2-16",
      "mars-v2-17",
      "mars-v2-18",
      "mars-v2-19",
      "mars-v2-20",
      "mars-v2-21",
      "mars-v2-22",
      "mars-v2-23",
      "mars-v2-24",
      "mars-v2-25",
      "mars-v2-26",
      "mars-v2-27",
      "mars-v2-28",
      "mars-v2-29",
      "mars-v2-30"
    ],
    "kind": "capstone",
    "practiceType": "template",
    "programMode": null,
    "sourceNumber": 31,
    "sourceId": "mars-31",
    "coverSrc": "./assets/brand/covers/course-31.jpg",
    "outcome": "互动纪念册",
    "checks": [
      "四类必备内容都有",
      "每个入口点得开",
      "下载后图和链接还能打开"
    ],
    "summary": "组合不同类型的作品；理解资源与入口的关系；保存能够重新打开的成品",
    "group": "判断、说明与作品展",
    "type": "项目第1步",
    "elective": false,
    "prompt": "用我提供的这些真实作品〔清单与文件〕制作互动纪念册。需要翻页、图片放大、视频播放和程序入口，每个入口对应实际资源。缺文件时明确提示，不用封面或截图假装能播放。作品介绍只根据我的记录写。",
    "standardPrompt": "用我提供的这些真实作品〔清单与文件〕制作互动纪念册。需要翻页、图片放大、视频播放和程序入口，每个入口对应实际资源。缺文件时明确提示，不用封面或截图假装能播放。作品介绍只根据我的记录写。",
    "projectId": "annual-exhibition",
    "projectStep": 1,
    "previousId": null,
    "templatePreviousId": null,
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "local",
    "requiresModel": false
  },
  {
    "designKey": "next-32",
    "number": 16,
    "track": "high",
    "module": "判断、说明与作品展",
    "title": "办一场能参观的AI作品展",
    "goals": [
      "面向观众组织作品",
      "通过同伴体验发现问题",
      "讲清自己的创作与AI边界"
    ],
    "conceptQuestion": "第一次来的同伴，能不能顺利找到和使用作品？",
    "narration": "浮在云上的四座小岛，团团闭着眼都能找到路——可第一次来的同学站在入口会愣住：先看哪一座？看完怎么回去？请一位同学真的走一遍，把他犹豫的那一步记下来，比问十句“好不好看”都管用。",
    "diagramAndExperiment": "展示观众路线“进入→选择作品→阅读或试玩→返回”。先解释观众与制作者的信息差，再让同伴按指定目标找作品，记录在哪一步犹豫。",
    "demonstrationAndGuide": "沿用作品星球或地图，用明确入口和返回路径展示完整参观过程。老师示范把“很酷”改成一个可操作建议，如“返回按钮看不见”。",
    "practiceAndUpgrade": "请同学试用，再改一处。请一位同学独立打开纪念册，找诗、看图、播短片、玩互动。记下他卡住的地方，把具体问题告诉AI，修改后再请他试一次。",
    "promptTemplate": "把我的互动纪念册改成〔展览主题〕作品展，沿用实际图文、视频与程序。让第一次来的观众能找到作品、打开观看或试玩，再返回目录。根据这条真实参观记录〔观察〕改一处体验，不丢失原内容和来源说明。",
    "artifactAndChecks": "可探索作品展；①同学按你的指路能走完；②说清哪件事是你定的、哪件是AI帮的；③举一个AI做错或做不到的例子。",
    "reusableLegacySources": [
      "mars-32"
    ],
    "usesNewLessonNumbers": [
      31
    ],
    "referenceBPagesForAdaptedIdeas": [
      15,
      18
    ],
    "implementationStatus": "design-only",
    "subtitle": "综合展陈 · 讲解与策展",
    "id": "mars-v2-32",
    "introduction": {
      "title": "邀请大家来看我们的作品展",
      "background": "纪念册准备展示了。团团想把作品摆成一张好逛的地图，请同学找一段视频、玩一个游戏，再顺利回到展览入口。",
      "tuantuan": "我想看看，别人能不能自己找到想看的作品。",
      "diandian": "请一位同伴来参观，我们看看哪里还可以改得更清楚。",
      "mission": "办一场能找到作品、打开欣赏并返回的互动作品展。"
    },
    "entryRoute": "#lesson/mars-v2-32/intro",
    "contentKey": "work-exhibition",
    "curriculumRevision": "concept-practice-2026",
    "contentVersion": "15.0.0",
    "displayNumber": 32,
    "globalNumber": 32,
    "concept": {
      "question": "第一次来的同伴，能不能顺利找到和使用作品？",
      "narration": "浮在云上的四座小岛，团团闭着眼都能找到路——可第一次来的同学站在入口会愣住：先看哪一座？看完怎么回去？请一位同学真的走一遍，把他犹豫的那一步记下来，比问十句“好不好看”都管用。",
      "diagram": [
        "观众的目标",
        "进入、查看与返回",
        "根据观察改善"
      ],
      "experiment": {
        "nodes": [
          "观众的目标",
          "进入、查看与返回",
          "根据观察改善"
        ],
        "title": "自己知道入口，别人也一定知道吗？",
        "options": [
          {
            "label": "只问“好看吗”",
            "output": "很难知道观众卡在哪一步。",
            "why": "请同伴完成一个具体参观任务。"
          },
          {
            "label": "请同伴找出一件视频作品",
            "output": "记录入口、播放与返回是否顺利。",
            "why": "根据实际犹豫的位置修改。"
          }
        ]
      },
      "takeaway": [
        "请同伴完成一个具体参观任务。",
        "根据实际犹豫的位置修改。"
      ]
    },
    "demonstration": {
      "component": "template",
      "legacyMaterial": 32
    },
    "requiredCapabilities": [
      "local_media_editor"
    ],
    "uses": [
      "mars-v2-31"
    ],
    "kind": "capstone",
    "practiceType": "template",
    "programMode": null,
    "sourceNumber": 32,
    "sourceId": "mars-32",
    "coverSrc": "./assets/brand/covers/course-32.jpg",
    "outcome": "可探索作品展",
    "checks": [
      "同学按你的指路能走完",
      "说清哪件事是你定的、哪件是AI帮的",
      "举一个AI做错或做不到的例子"
    ],
    "summary": "面向观众组织作品；通过同伴体验发现问题；讲清自己的创作与AI边界",
    "group": "判断、说明与作品展",
    "type": "项目第2步",
    "elective": false,
    "prompt": "把我的互动纪念册改成〔展览主题〕作品展，沿用实际图文、视频与程序。让第一次来的观众能找到作品、打开观看或试玩，再返回目录。根据这条真实参观记录〔观察〕改一处体验，不丢失原内容和来源说明。",
    "standardPrompt": "把我的互动纪念册改成〔展览主题〕作品展，沿用实际图文、视频与程序。让第一次来的观众能找到作品、打开观看或试玩，再返回目录。根据这条真实参观记录〔观察〕改一处体验，不丢失原内容和来源说明。",
    "projectId": "annual-exhibition",
    "projectStep": 2,
    "previousId": "mars-v2-31",
    "templatePreviousId": "mars-v2-31",
    "availability": "百炼创作 · 课堂练习",
    "capabilityMode": "local",
    "requiresModel": false
  }
];
export const nextLessonById=id=>nextLessons.find(l=>l.id===id);
export const nextLessonByNumber=n=>nextLessons.find(l=>l.globalNumber===n);
export const nextPhases=['AI探索站','参考示例','操作引导','实践动手','结果呈现'];
export const nextModules=[{"start":1,"end":4,"name":"认识AI"},{"start":5,"end":8,"name":"学习、生活与声音"},{"start":9,"end":12,"name":"图像表达"},{"start":13,"end":16,"name":"交互作品"},{"start":17,"end":20,"name":"森林探险项目"},{"start":21,"end":24,"name":"资料、数据与助手"},{"start":25,"end":28,"name":"完整短片项目"},{"start":29,"end":32,"name":"判断、说明与作品展"}];
