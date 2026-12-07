---
layout: default
title: Experiences
i18n_title: nav.experiences
navbar_title: Experiences
permalink: /experiences/
redirect_from:
  - /experiences.html
---

<link rel="stylesheet" href="{{ '/assets/bytedance/entry.css' | relative_url }}">

<div class="row">
    <div class="col">
        <div class="card border-0 shadow-sm bg-white">
            <div class="card-body">
                <h1 class="card-title h4">
                    <i class="fas fa-briefcase" aria-hidden="true"></i> <span data-lang-content="en">Research Internship</span><span data-lang-content="zh">研究与实习</span>
                </h1>
                <div class="row mb-4">
                    <div class="col">
                        <h2 class="h5"><span data-lang-content="en">Algorithm Researcher, Foundation Models / Simulation</span><span data-lang-content="zh">算法研究员 · 基础模型与仿真</span></h2>
                        <p class="text-muted"><span data-lang-content="en">Knowin AI Inc. (Shenzhen) | September 2025 - Present</span><span data-lang-content="zh">诺因智能（深圳）｜2025 年 9 月至今</span></p>
                        <p class="knowin-summary">{% include experience_text.html text=site.data.knowin.summary metrics=site.data.metrics.knowin %}</p>
                        <ul class="knowin-highlights pl-4 mb-0">
                            {% for highlight in site.data.knowin.highlights %}
                            <li class="mb-2">{% include experience_text.html text=highlight metrics=site.data.metrics.knowin %}</li>
                            {% endfor %}
                        </ul>
                        <a class="byte-experience-entry" href="{{ '/experiences/knowin/' | relative_url }}">
                            <div>
                                <span class="entry-kicker"><span data-lang-content="en">Knowin · Embodied AI research</span><span data-lang-content="zh">诺因智能 · 具身智能研究</span></span>
                                <strong>{% include experience_text.html text=site.data.knowin.entry_title %}</strong>
                                <p>{% include experience_text.html text=site.data.knowin.entry_description %}</p>
                                <span class="entry-action">{% include experience_text.html text=site.data.knowin.entry_action %}</span>
                            </div>
                            <div class="entry-diagram" aria-hidden="true"><span><span data-lang-content="en">Data & evaluation</span><span data-lang-content="zh">数据与评测</span></span><i></i><b><span data-lang-content="en">Foundation models</span><span data-lang-content="zh">基础模型</span></b><i></i><span><span data-lang-content="en">Simulation policies</span><span data-lang-content="zh">仿真策略</span></span></div>
                        </a>
                    </div>
                </div>
                <div class="row mb-4">
                    <div class="col">
                        <h2 class="h5"><span data-lang-content="en">Algorithm Engineer, Data-AML</span><span data-lang-content="zh">算法工程师 · Data-AML</span></h2>
                        <p class="text-muted"><span data-lang-content="en">ByteDance Inc. | March 2025 - September 2025 </span><span data-lang-content="zh">字节跳动｜2025 年 3 月至 9 月</span></p>
                        <p class="byte-experience-summary"><span class="lang-en" data-lang-content="en">Worked on training-platform reliability at Data-AML, shipping log alerts and a service upgrade, and developing and testing model-synchronization changes. Led OnCallAgent to connect documentation, multimodal models and operational tools in one troubleshooting workflow. Built interfaces and a demo, adapted the project to different environments, and completed it in 2026 as DevOps-MAS with memory, case management, training-data export and standalone deployment.</span><span class="lang-zh" data-lang-content="zh">在 Data-AML 参与训练平台维护，完成日志预警和服务升级，推进模型同步功能的开发与联调。主导 OnCallAgent，把文档、多模态模型与运维工具接入同一套排查流程；制作界面和 Demo，处理环境迁移，并在 2026 年以 DevOps-MAS 收尾，整合记忆、案例管理、训练数据导出与独立部署。</span></p>
                        <a class="byte-experience-entry" href="{{ '/experiences/bytedance/' | relative_url }}">
                            <div><span class="entry-kicker"><span data-lang-content="en">ByteDance · Engineering case study</span><span data-lang-content="zh">ByteDance · 实习项目</span></span><strong><span class="lang-en" data-lang-content="en">From training infrastructure to intelligent DevOps</span><span class="lang-zh" data-lang-content="zh">从训练平台维护，到智能运维系统</span></strong><p><span class="lang-en" data-lang-content="en">Explore the alerts, synchronization, Agent development, testing and delivery behind six months at Data-AML and the 2026 wrap-up.</span><span class="lang-zh" data-lang-content="zh">从日志告警、模型同步，到 Agent 开发、测试与交付，展开看这半年的工作和 2026 年项目收尾。</span></p><span class="entry-action"><span class="lang-en" data-lang-content="en">Explore the internship</span><span class="lang-zh" data-lang-content="zh">查看完整实习经历</span></span></div>
                            <div class="entry-diagram" aria-hidden="true"><span><span data-lang-content="en">Training</span><span data-lang-content="zh">训练平台</span></span><i></i><b>OnCallAgent</b><i></i><span>DevOps-MAS</span></div>
                        </a>

                    </div>
                </div>
                <div class="row mb-4">
                    <div class="col">
                        <h2 class="h5"><span data-lang-content="en">Research Intern</span><span data-lang-content="zh">科研实习生</span></h2>
                        <p class="text-muted"><span data-lang-content="en">Hong Kong University of Science and Technology(GZ) | Fall 2023 - Fall 2024</span><span data-lang-content="zh">香港科技大学（广州）｜2023 年秋至 2024 年秋</span></p>
                        <p><span data-lang-content="en">Research intern in the CityMind group led by Prof. Yuxuan Liang. Worked on multimodal learning, spatio-temporal data mining, and time series forecasting; implemented and enhanced graph-based urban traffic prediction models; developed ST-LoRA and multimodal modules for spatio-temporal prediction.</span><span data-lang-content="zh">在梁钰轩教授带领的 CityMind 课题组开展科研实习，研究多模态学习、时空数据挖掘和时间序列预测。实现并改进基于图的城市交通预测模型，开发 ST-LoRA 和用于时空预测的多模态模块。</span></p>
                    </div>
                </div>
                <div class="row mb-4">
                    <div class="col">
                        <h2 class="h5"><span data-lang-content="en">AI Research Intern</span><span data-lang-content="zh">人工智能科研实习生</span></h2>
                        <p class="text-muted"><span data-lang-content="en">Neusoft Corporation & Jinan University | Fall 2023</span><span data-lang-content="zh">东软集团与暨南大学｜2023 年秋</span></p>
                        <p><span data-lang-content="en">Participated in a joint artificial intelligence internship project between Neusoft Corporation and Jinan University. Focused on multimodal emotion recognition algorithm development and system implementation.</span><span data-lang-content="zh">参与东软集团与暨南大学联合开展的人工智能实习项目，负责多模态情感识别算法开发与系统实现。</span></p>
                    </div>
                </div>
                <div class="row mb-4">
                    <div class="col">
                        <h2 class="h5"><span data-lang-content="en">Research Intern</span><span data-lang-content="zh">科研实习生</span></h2>
                        <p class="text-muted"><span data-lang-content="en">Sun Yat-Sen University | Spring 2023</span><span data-lang-content="zh">中山大学｜2023 年春</span></p>
                        <p><span data-lang-content="en">Research intern in the GEAR (Graph lEARning) group led by Prof. Liang Chen. Studied long-tail and OOD problems in graph-structured data; reproduced and improved GNN architectures and graph sampling methods through subgraph encoding and tree-graph transformation.</span><span data-lang-content="zh">在陈亮教授带领的 GEAR（Graph lEARning）课题组开展科研实习，研究图结构数据中的长尾与分布外问题；结合子图编码和树图转换，复现并改进图神经网络架构与图采样方法。</span></p>
                    </div>
                </div>
                <div class="row mb-4">
                    <div class="col">
                        <h2 class="h5"><span data-lang-content="en">Algorithm Learning Engineer</span><span data-lang-content="zh">算法教研工程师</span></h2>
                        <p class="text-muted"><span data-lang-content="en">Guangzhou Sesame Coding Education Technology Co., Ltd. | Fall 2021</span><span data-lang-content="zh">广州芝麻编程教育科技有限公司｜2021 年秋</span></p>
                        <p><span data-lang-content="en">Analyzed programming-contest algorithms, produced training materials, and supported Online Judge platform development, maintenance, and test-data generation.</span><span data-lang-content="zh">分析程序设计竞赛算法，编写培训材料，参与在线评测平台的开发、维护与测试数据生成。</span></p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<div class="row mt-4">
    <div class="col">
        <div class="card border-0 shadow-sm bg-white">
            <div class="card-body">
                <h2 class="card-title h4">
                    <i class="fas fa-university" aria-hidden="true"></i> <span data-lang-content="en">Campus</span><span data-lang-content="zh">校园经历</span>
                </h2>
                <div class="row mb-4">
                    <div class="col">
                        <h3 class="h5"><span data-lang-content="en">Class President</span><span data-lang-content="zh">班长</span></h3>
                        <p class="text-muted"><span data-lang-content="en">The 20th Network Engineering Class Committee of Jinan University | 2020-2024</span><span data-lang-content="zh">暨南大学 2020 级网络工程班委会｜2020—2024 年</span></p>
                        <p><span data-lang-content="en">Handled academic affairs, assessments, scholarships, and faculty meetings while maintaining strong relationships with classmates. Developed communication and coordination skills through this leadership role.</span><span data-lang-content="zh">负责教务、评优、奖学金和师生会议等事务，与同学保持良好沟通，在班级工作中锻炼组织与协调能力。</span></p>
                    </div>
                </div>
                <div class="row mb-4">
                    <div class="col">
                        <h3 class="h5"><span data-lang-content="en">Minister of Propaganda Department</span><span data-lang-content="zh">宣传部部长</span></h3>
                        <p class="text-muted"><span data-lang-content="en">Jinan University student dormitory building association | 2020-2022</span><span data-lang-content="zh">暨南大学学生宿舍楼栋管理委员会｜2020—2022 年</span></p>
                        <p><span data-lang-content="en">Improved coordination and scheduling skills, learned photography, social media management, design software (PS/PR), and publicity work.</span><span data-lang-content="zh">参与活动协调与安排，学习摄影、新媒体运营、PS/PR 设计软件和宣传工作。</span></p>
                    </div>
                </div>
                <div class="row mb-4">
                    <div class="col">
                        <h3 class="h5"><span data-lang-content="en">Club Membership</span><span data-lang-content="zh">社团经历</span></h3>
                        <p class="text-muted"><span data-lang-content="en">Jinan University Computer Geek Association | 2020-2024</span><span data-lang-content="zh">暨南大学计算机极客协会｜2020—2024 年</span></p>
                        <p><span data-lang-content="en">Created Unity games, released 4 RPG indie games, gained project management experience. Released "Orphan of the Petal" on Steam with positive reviews.</span><span data-lang-content="zh">使用 Unity 开发游戏，发布 4 款独立 RPG，积累项目管理经验；《Orphan of the Petal》在 Steam 发布并获得好评。</span></p>
                    </div>
                </div>
                <div class="row mb-4">
                    <div class="col">
                        <h3 class="h5"><span data-lang-content="en">Club Membership</span><span data-lang-content="zh">社团经历</span></h3>
                        <p class="text-muted"><span data-lang-content="en">The ACM Programming Team of Jinan University | 2020-2023</span><span data-lang-content="zh">暨南大学 ACM 程序设计竞赛队｜2020—2023 年</span></p>
                        <p><span data-lang-content="en">Achieved 1762 rating (max. candidate master, 1961) on Codeforces. First freshman to win bronze medal in varsity team history and achieve AK in varsity competition.</span><span data-lang-content="zh">Codeforces 积分 1762，最高达到 Candidate Master（1961）。成为校队历史上首位获得铜牌的大一学生，并在校赛中完成全题通过（AK）。</span></p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
