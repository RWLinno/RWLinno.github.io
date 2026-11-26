(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const pair = (zh, en) => ({ zh, en });
  const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const t = (value) => value[lang === 'en' ? 'en' : 'zh'];
  const saved = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* Storage may be disabled. */ } };
  let lang = saved('rwlinno-language') === 'zh' ? 'zh-CN' : 'en';
  const preferredTheme = saved('rwlinno-theme');
  let theme = preferredTheme === 'light' || preferredTheme === 'dark'
    ? preferredTheme : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  let architecture = 'orchestration';
  let mode = 'running';
  let step = 0;
  let scenario = 'redis';
  let filter = 'all';

  const modules = {
  "orchestration": {
    "kind": {
      "zh": "任务编排",
      "en": "Workflow"
    },
    "title": {
      "zh": "先理解问题，再安排处理方式",
      "en": "Understand the question, then coordinate"
    },
    "body": {
      "zh": "我把文字、截图、对话上下文和处理结果放到统一流程中，让不同 Agent 能接着同一个问题继续工作。",
      "en": "I brought text, images, conversation context and results into one workflow so different Agents can work on the same investigation."
    },
    "points": [
      {
        "zh": "根据关键词、领域线索、图片和文档引用选择处理角色。",
        "en": "Select roles using keywords, domain signals, images and document references."
      },
      {
        "zh": "复杂问题补充专业角色，再汇总各自的发现。",
        "en": "Bring in specialists when needed and combine their findings."
      },
      {
        "zh": "记录每一步的结果，遇到失败时保留继续处理的路径。",
        "en": "Record each step and provide a fallback when a step fails."
      }
    ],
    "result": {
      "zh": "从提问到回答，保留问题的来龙去脉。",
      "en": "Keep the context intact from question to response."
    }
  },
  "retrieval": {
    "kind": {
      "zh": "文档检索",
      "en": "Document retrieval"
    },
    "title": {
      "zh": "让回答能找到相关的资料",
      "en": "Find the material behind an answer"
    },
    "body": {
      "zh": "工程师可以直接引用知道的文档，也可以让系统寻找与问题相关的内容。我整理了文档加载、分段、排序和上下文提取。",
      "en": "Engineers can reference a known document or search for relevant material. I implemented loading, sectioning, ranking and context extraction."
    },
    "points": [
      {
        "zh": "@文档名直接定位已有线索。",
        "en": "Use @document to follow a known lead."
      },
      {
        "zh": "根据文件名、关键词、标题和段落匹配相关内容。",
        "en": "Match filenames, keywords, headings and sections."
      },
      {
        "zh": "把文档和数据库检索放到同一个入口下管理。",
        "en": "Manage document and database retrieval through a shared interface."
      }
    ],
    "result": {
      "zh": "把找到的资料带进回答，方便沿着来源继续排查。",
      "en": "Bring retrieved material into the answer for further investigation."
    }
  },
  "tools": {
    "kind": {
      "zh": "工具调用",
      "en": "Tool use"
    },
    "title": {
      "zh": "让助手能查状态、读日志",
      "en": "Let the assistant inspect system state"
    },
    "body": {
      "zh": "我把常见运维操作接成工具，让模型的分析能够结合实际查询返回的信息。",
      "en": "I exposed common operational checks as tools so model reasoning can use the information they return."
    },
    "points": [
      {
        "zh": "数据库健康检查：查看连接和服务状态。",
        "en": "Database health: inspect connections and service state."
      },
      {
        "zh": "日志分析：寻找错误模式和相关线索。",
        "en": "Log analysis: find error patterns and relevant clues."
      },
      {
        "zh": "系统监控：补充资源与运行状态。",
        "en": "System monitoring: add resource and runtime context."
      }
    ],
    "result": {
      "zh": "统一工具的参数和结果，方便继续接入新的检查能力。",
      "en": "Use consistent inputs and results so new checks can be added."
    }
  },
  "memory": {
    "kind": {
      "zh": "记忆与案例",
      "en": "Memory and cases"
    },
    "title": {
      "zh": "记住当前问题，也记住过去的经验",
      "en": "Remember the conversation and past experience"
    },
    "body": {
      "zh": "排查往往需要连续追问。我把正在讨论的内容、长期知识和已经解决的案例分开组织，让每种信息在合适的时候进入上下文。",
      "en": "Investigations often involve follow-up questions. I separated the current conversation, persistent knowledge and resolved incidents so each can contribute useful context."
    },
    "points": [
      {
        "zh": "短期记忆衔接当前对话。",
        "en": "Short-term memory connects the current conversation."
      },
      {
        "zh": "长期记忆保存可复用的知识。",
        "en": "Long-term memory retains reusable knowledge."
      },
      {
        "zh": "案例记忆寻找相似症状、根因和处理步骤。",
        "en": "Case memory retrieves similar symptoms, causes and resolutions."
      }
    ],
    "result": {
      "zh": "下一次遇到相似问题，可以从已有经验开始。",
      "en": "Start a similar investigation from what is already known."
    }
  },
  "sft": {
    "kind": {
      "zh": "训练数据",
      "en": "Training data"
    },
    "title": {
      "zh": "把有用的交互整理成训练材料",
      "en": "Turn useful interactions into training material"
    },
    "body": {
      "zh": "收尾版本把对话、已解决案例和人工整理的样本接入同一个收集流程，方便筛选和导出。",
      "en": "The final version collects conversations, resolved cases and curated examples in one place for filtering and export."
    },
    "points": [
      {
        "zh": "收集交互，按置信度和回答长度筛选。",
        "en": "Collect interactions and filter by confidence and response length."
      },
      {
        "zh": "将问题、根因和解决方式整理成问答样本。",
        "en": "Convert problems, causes and resolutions into examples."
      },
      {
        "zh": "导出 Alpaca / ShareGPT，生成 LoRA / QLoRA 配置。",
        "en": "Export Alpaca / ShareGPT data and generate LoRA / QLoRA configuration."
      }
    ],
    "result": {
      "zh": "把日常积累接到后续训练的数据准备环节。",
      "en": "Connect accumulated experience to training-data preparation."
    }
  }
};
  const states = {
  "running": {
    "cells": [
      [
        {
          "zh": "任务设置",
          "en": "Job settings"
        },
        {
          "zh": "确定训练阶段",
          "en": "Set the stage"
        },
        {
          "zh": "用户提交任务和同步设置。",
          "en": "The user submits a job and synchronization settings."
        }
      ],
      [
        {
          "zh": "任务调度",
          "en": "Scheduling"
        },
        {
          "zh": "传递配置",
          "en": "Pass the setting"
        },
        {
          "zh": "随任务下发到对应角色。",
          "en": "Carry configuration to the assigned roles."
        }
      ],
      [
        {
          "zh": "参数服务器",
          "en": "Parameter server"
        },
        {
          "zh": "更新模型状态",
          "en": "Update model state"
        },
        {
          "zh": "在创建和重载时接收配置。",
          "en": "Receive the setting on creation and reload."
        }
      ],
      [
        {
          "zh": "同步与快照",
          "en": "Sync and snapshots"
        },
        {
          "zh": "按设置工作",
          "en": "Follow the setting"
        },
        {
          "zh": "根据模型状态判断后续操作。",
          "en": "Use model state to determine subsequent actions."
        }
      ]
    ],
    "note": {
      "zh": "我的工作沿着这条路径，把同一个设置传递到各个环节。",
      "en": "My work followed this path to carry the same setting across components."
    }
  },
  "stopped": {
    "cells": [
      [
        {
          "zh": "任务设置",
          "en": "Job settings"
        },
        {
          "zh": "发出暂停要求",
          "en": "Request a pause"
        },
        {
          "zh": "任务配置带上暂停同步的条件。",
          "en": "The job carries the condition for pausing synchronization."
        }
      ],
      [
        {
          "zh": "任务调度",
          "en": "Scheduling"
        },
        {
          "zh": "保持条件一致",
          "en": "Keep the condition consistent"
        },
        {
          "zh": "阶段与角色都要拿到更新后的值。",
          "en": "Stages and roles need the updated value."
        }
      ],
      [
        {
          "zh": "参数服务器",
          "en": "Parameter server"
        },
        {
          "zh": "保存当前状态",
          "en": "Retain the current state"
        },
        {
          "zh": "让模型元数据记录这一条件。",
          "en": "Record the condition in model metadata."
        }
      ],
      [
        {
          "zh": "同步与快照",
          "en": "Sync and snapshots"
        },
        {
          "zh": "读取状态再判断",
          "en": "Check state before acting"
        },
        {
          "zh": "同步和快照环节读取同一条件。",
          "en": "Synchronization and snapshots read the same condition."
        }
      ]
    ],
    "note": {
      "zh": "联调既要检查参数有没有传到，也要检查后续行为是否一致。",
      "en": "Integration checks cover both parameter propagation and downstream behavior."
    }
  },
  "restore": {
    "cells": [
      [
        {
          "zh": "已有快照",
          "en": "Saved snapshot"
        },
        {
          "zh": "读取元数据",
          "en": "Read metadata"
        },
        {
          "zh": "恢复模型时读回相关状态。",
          "en": "Read the relevant state when restoring the model."
        }
      ],
      [
        {
          "zh": "任务阶段",
          "en": "Job stage"
        },
        {
          "zh": "对照当前配置",
          "en": "Check current settings"
        },
        {
          "zh": "核对恢复前后的阶段和条件。",
          "en": "Compare stages and conditions across restoration."
        }
      ],
      [
        {
          "zh": "参数服务器",
          "en": "Parameter server"
        },
        {
          "zh": "重新接收状态",
          "en": "Receive restored state"
        },
        {
          "zh": "在重载路径中继续传递配置。",
          "en": "Carry the configuration through reloading."
        }
      ],
      [
        {
          "zh": "同步与快照",
          "en": "Sync and snapshots"
        },
        {
          "zh": "继续检查后续行为",
          "en": "Check what happens next"
        },
        {
          "zh": "把恢复场景纳入联调和维护记录。",
          "en": "Include restoration in testing and maintenance notes."
        }
      ]
    ],
    "note": {
      "zh": "恢复路径容易遗漏状态，因此需要与正常启动一起考虑。",
      "en": "Restoration needs to preserve state just as a normal start does."
    }
  }
};
  const stepLabels = [
  {
    "zh": "理解问题",
    "en": "Understand"
  },
  {
    "zh": "安排处理",
    "en": "Route"
  },
  {
    "zh": "寻找线索",
    "en": "Investigate"
  },
  {
    "zh": "组织回答",
    "en": "Respond"
  },
  {
    "zh": "积累经验",
    "en": "Retain"
  }
];
  const scenarios = {
  "redis": {
    "name": {
      "zh": "Redis 连接超时",
      "en": "Redis connection timeout"
    },
    "query": {
      "zh": "Redis 请求开始超时，我应该先检查什么？可以参考 @redis_troubleshooting 文档。",
      "en": "Redis requests are timing out. What should I check first? Please refer to @redis_troubleshooting."
    },
    "evidence": [
      {
        "zh": "连接异常",
        "en": "Connection issue"
      },
      {
        "zh": "文档引用",
        "en": "Document reference"
      },
      {
        "zh": "健康检查",
        "en": "Health check"
      }
    ],
    "steps": [
      [
        {
          "zh": "把问题和已有线索放到一起",
          "en": "Bring the question and clues together"
        },
        {
          "zh": "识别 Redis、超时现象和用户指定的文档，把它们保留在同一上下文里。",
          "en": "Keep Redis, the timeout symptoms and the referenced document in the same context."
        },
        [
          {
            "zh": "确认问题涉及的组件。",
            "en": "Identify the affected component."
          },
          {
            "zh": "保留用户已经找到的资料。",
            "en": "Retain the source the user has already found."
          }
        ]
      ],
      [
        {
          "zh": "选择与问题相关的处理方式",
          "en": "Select the relevant processing path"
        },
        {
          "zh": "由路由选择知识或检索角色，结合问题需要补充日志和工具检查。",
          "en": "Route to knowledge or retrieval processing, adding log or tool checks as needed."
        },
        [
          {
            "zh": "用文档解释常见原因。",
            "en": "Use documentation to explain common causes."
          },
          {
            "zh": "用查询结果补充当前状态。",
            "en": "Use tool results to add current-state information."
          }
        ]
      ],
      [
        {
          "zh": "对照文档和连接状态",
          "en": "Compare guidance with connection state"
        },
        {
          "zh": "围绕连接池、服务健康和错误日志组织线索，找出值得优先检查的方向。",
          "en": "Organize clues around connection pools, service health and error logs to prioritize the investigation."
        },
        [
          {
            "zh": "找到相关文档段落。",
            "en": "Retrieve relevant document sections."
          },
          {
            "zh": "汇集健康检查和日志结果。",
            "en": "Gather health-check and log results."
          }
        ]
      ],
      [
        {
          "zh": "给出有顺序的排查步骤",
          "en": "Present an ordered investigation"
        },
        {
          "zh": "把发现整理成当前现象、可能原因和下一步检查，让工程师能够继续追问或核查。",
          "en": "Organize findings into symptoms, possible causes and next checks so the engineer can continue the investigation."
        },
        [
          {
            "zh": "说明每一步要检查什么。",
            "en": "Explain what each step checks."
          },
          {
            "zh": "保留文档与工具返回的依据。",
            "en": "Keep the supporting documents and tool results."
          }
        ]
      ],
      [
        {
          "zh": "把解决过程留成案例",
          "en": "Retain the resolution as a case"
        },
        {
          "zh": "问题解决后，记录症状、根因和有效处理步骤，供相似问题检索。",
          "en": "After resolution, record symptoms, cause and effective steps for retrieval in similar cases."
        },
        [
          {
            "zh": "连接当前对话与案例记录。",
            "en": "Connect the conversation to its case record."
          },
          {
            "zh": "将合适的内容整理成训练样本。",
            "en": "Prepare suitable content as training examples."
          }
        ]
      ]
    ]
  },
  "logs": {
    "name": {
      "zh": "训练日志异常",
      "en": "Training-log issue"
    },
    "query": {
      "zh": "训练任务出现 Worker lost，日志也在持续增长。应该怎样定位？",
      "en": "A training job reports Worker lost and its logs keep growing. How should I investigate?"
    },
    "evidence": [
      {
        "zh": "任务状态",
        "en": "Job state"
      },
      {
        "zh": "异常日志",
        "en": "Error logs"
      },
      {
        "zh": "角色与容器",
        "en": "Role and container"
      }
    ],
    "steps": [
      [
        {
          "zh": "先明确是哪一个任务出了问题",
          "en": "Identify the affected job"
        },
        {
          "zh": "把任务、角色、容器和异常时间联系起来，为后续日志分析确定范围。",
          "en": "Connect the job, role, container and time window to define the scope of log analysis."
        },
        [
          {
            "zh": "关注异常出现的时间。",
            "en": "Identify when the issue started."
          },
          {
            "zh": "保留角色和容器的关联。",
            "en": "Keep the role-to-container relationship."
          }
        ]
      ],
      [
        {
          "zh": "让日志分析接手",
          "en": "Bring in log analysis"
        },
        {
          "zh": "将错误文本交给日志角色，必要时补充指标或相关文档。",
          "en": "Send error text to the log specialist, adding metrics or documentation as needed."
        },
        [
          {
            "zh": "区分错误信息与背景输出。",
            "en": "Distinguish errors from background output."
          },
          {
            "zh": "沿同一任务继续收集线索。",
            "en": "Gather more context for the same job."
          }
        ]
      ],
      [
        {
          "zh": "把日志和状态放在一起看",
          "en": "Read logs alongside system state"
        },
        {
          "zh": "结合异常模式、日志体积和任务状态，整理事件发生的顺序。",
          "en": "Combine error patterns, log volume and job state to reconstruct the sequence of events."
        },
        [
          {
            "zh": "识别反复出现的错误。",
            "en": "Identify recurring errors."
          },
          {
            "zh": "对照状态变化的时间。",
            "en": "Compare the timing of state changes."
          }
        ]
      ],
      [
        {
          "zh": "把排查方向说清楚",
          "en": "Explain the next checks"
        },
        {
          "zh": "按优先级列出需要核查的状态和日志，让工程师从明确的入口继续排查。",
          "en": "Prioritize the states and logs to inspect, giving the engineer clear next steps."
        },
        [
          {
            "zh": "说明每条线索对应的检查。",
            "en": "Connect each clue to a check."
          },
          {
            "zh": "整理需要补充的信息。",
            "en": "List information still needed."
          }
        ]
      ],
      [
        {
          "zh": "记录有效的排查过程",
          "en": "Capture the useful process"
        },
        {
          "zh": "将最终确认的症状、原因和处理方式保存下来，供下一次类似问题使用。",
          "en": "Save the confirmed symptoms, cause and resolution for the next similar issue."
        },
        [
          {
            "zh": "保留关键检查步骤。",
            "en": "Retain the key investigation steps."
          },
          {
            "zh": "让案例能够再次被检索。",
            "en": "Make the case retrievable."
          }
        ]
      ]
    ]
  },
  "visual": {
    "name": {
      "zh": "监控截图分析",
      "en": "Dashboard screenshot"
    },
    "query": {
      "zh": "监控截图上出现了一段延迟抬升，接下来应该对照哪些指标？",
      "en": "A dashboard screenshot shows a period of rising latency. Which metrics should I compare next?"
    },
    "evidence": [
      {
        "zh": "监控截图",
        "en": "Dashboard image"
      },
      {
        "zh": "时间窗口",
        "en": "Time window"
      },
      {
        "zh": "指标上下文",
        "en": "Metric context"
      }
    ],
    "steps": [
      [
        {
          "zh": "把截图放回问题里理解",
          "en": "Read the image in context"
        },
        {
          "zh": "同时接收截图和问题，明确用户关注的是哪条曲线、哪个时间段。",
          "en": "Read the image with the question to identify the metric and time window of interest."
        },
        [
          {
            "zh": "保留文字与图像的关联。",
            "en": "Keep the image connected to the question."
          },
          {
            "zh": "确定需要解释的变化。",
            "en": "Identify the change to explain."
          }
        ]
      ],
      [
        {
          "zh": "进入视觉处理流程",
          "en": "Use the visual processing path"
        },
        {
          "zh": "图像输入引导路由选择视觉角色，再结合指标或知识角色补充背景。",
          "en": "Route image input to the visual specialist, with metrics or knowledge providing context."
        },
        [
          {
            "zh": "使用支持图像的模型。",
            "en": "Use a model that accepts images."
          },
          {
            "zh": "把观察结果交回统一流程。",
            "en": "Return observations to the shared workflow."
          }
        ]
      ],
      [
        {
          "zh": "把趋势与相关指标对齐",
          "en": "Connect trends and related metrics"
        },
        {
          "zh": "描述截图中可见的变化，再结合指标定义和历史案例确定核查方向。",
          "en": "Describe visible changes and use metric definitions and past cases to guide follow-up checks."
        },
        [
          {
            "zh": "观察变化发生的时间。",
            "en": "Observe when the change occurs."
          },
          {
            "zh": "查找相关指标和文档。",
            "en": "Find related metrics and documentation."
          }
        ]
      ],
      [
        {
          "zh": "给出补充检查的顺序",
          "en": "Prioritize follow-up checks"
        },
        {
          "zh": "围绕同一时间窗口，对照请求量、资源变化和错误率，组织下一步的检查。",
          "en": "Use the same time window to compare request volume, resource changes and error rate."
        },
        [
          {
            "zh": "说明不同指标之间的关系。",
            "en": "Explain the relationship between metrics."
          },
          {
            "zh": "把图表观察转成具体检查。",
            "en": "Turn visual observations into concrete checks."
          }
        ]
      ],
      [
        {
          "zh": "保存跨模态排查经验",
          "en": "Retain the multimodal investigation"
        },
        {
          "zh": "问题确认后，把图像提供的线索与最终解决方式整理进案例。",
          "en": "Once the issue is confirmed, connect the visual clues and final resolution in a case record."
        },
        [
          {
            "zh": "记录哪些线索帮助定位。",
            "en": "Record which clues helped."
          },
          {
            "zh": "为相似截图问题提供参考。",
            "en": "Provide a reference for similar visual issues."
          }
        ]
      ]
    ]
  }
};
  const work = [
  [
    "platform",
    {
      "zh": "异常角色监控",
      "en": "Lost-role monitoring"
    },
    {
      "zh": "关联训练任务的角色、容器与监控状态，定位 Worker lost。",
      "en": "Connect training roles, containers and monitoring state to locate Worker lost."
    },
    {
      "zh": "新增异常监控与告警。",
      "en": "Added monitoring and alerts."
    },
    null
  ],
  [
    "platform",
    {
      "zh": "日志体积预警",
      "en": "Log-size alerts"
    },
    {
      "zh": "读取训练日志，估算体积，对超过 1 GB 的情况发出预警。",
      "en": "Read training logs, estimate their size and alert when they exceed 1 GB."
    },
    {
      "zh": "把日志信息带进排查流程。",
      "en": "Brought log information into troubleshooting."
    },
    null
  ],
  [
    "platform",
    {
      "zh": "兼容处理与服务升级",
      "en": "Compatibility and service upgrade"
    },
    {
      "zh": "处理日志读取失败、超时和旧版 Python 格式差异，打包镜像并升级服务。",
      "en": "Handle failed log reads, timeouts and older Python formatting, then package and upgrade the service."
    },
    {
      "zh": "完成告警工具的上线。",
      "en": "Released the alerting update."
    },
    null
  ],
  [
    "platform",
    {
      "zh": "训练同步参数传递",
      "en": "Synchronization settings"
    },
    {
      "zh": "将用户配置从任务入口传到参数服务器和模型元数据。",
      "en": "Carry user settings from job submission to parameter servers and model metadata."
    },
    {
      "zh": "联调验证参数传递。",
      "en": "Verified parameter propagation through integration checks."
    },
    null
  ],
  [
    "platform",
    {
      "zh": "模型与快照联调",
      "en": "Model and snapshot integration"
    },
    {
      "zh": "调整同步与快照的判断逻辑，检查阶段切换、重载和恢复路径。",
      "en": "Revise synchronization and snapshot logic and inspect stage changes, reloads and restoration."
    },
    {
      "zh": "定位状态标记异常并整理交接。",
      "en": "Investigated a state-marker issue and prepared the handover."
    },
    null
  ],
  [
    "agent",
    {
      "zh": "统一问题与结果",
      "en": "Shared questions and results"
    },
    {
      "zh": "把文字、截图、对话背景与处理结果放进同一套输入输出。",
      "en": "Bring text, screenshots, conversation context and results into shared inputs and outputs."
    },
    {
      "zh": "让专业角色能够衔接工作。",
      "en": "Enabled roles to work together."
    },
    null
  ],
  [
    "agent",
    {
      "zh": "问题路由",
      "en": "Question routing"
    },
    {
      "zh": "综合关键词、领域线索、图片与文档引用，选择合适的处理角色。",
      "en": "Use keywords, domain signals, images and document references to select a role."
    },
    {
      "zh": "覆盖不同类型的运维提问。",
      "en": "Covered different kinds of operational questions."
    },
    null
  ],
  [
    "agent",
    {
      "zh": "专业角色协作",
      "en": "Specialist coordination"
    },
    {
      "zh": "组织日志、指标、视觉、知识、检索、搜索和综合处理。",
      "en": "Organize log, metric, visual, knowledge, retrieval, search and synthesis processing."
    },
    {
      "zh": "按问题需要补充处理角色。",
      "en": "Added specialists as needed."
    },
    null
  ],
  [
    "agent",
    {
      "zh": "排查流程编排",
      "en": "Diagnostic workflow"
    },
    {
      "zh": "连接上下文、任务分配、执行记录和结果汇总。",
      "en": "Connect context, task routing, execution records and response synthesis."
    },
    {
      "zh": "让每一步能够继续追踪。",
      "en": "Made workflow steps traceable."
    },
    null
  ],
  [
    "agent",
    {
      "zh": "文档检索与引用",
      "en": "Document search and references"
    },
    {
      "zh": "加载和分段文档，按相关性整理内容，支持 @文档 精确引用。",
      "en": "Load and section documents, rank relevant content and support explicit @document references."
    },
    {
      "zh": "把相关资料带进回答。",
      "en": "Brought relevant material into responses."
    },
    null
  ],
  [
    "agent",
    {
      "zh": "文档与数据库检索",
      "en": "Retrieval backends"
    },
    {
      "zh": "用统一入口管理文档和数据库检索，并提供不同检索策略。",
      "en": "Manage document and database retrieval through a shared interface with several strategies."
    },
    {
      "zh": "方便按数据来源选择检索方式。",
      "en": "Allowed retrieval to fit the data source."
    },
    null
  ],
  [
    "agent",
    {
      "zh": "三层记忆",
      "en": "Three memory layers"
    },
    {
      "zh": "区分当前对话、长期知识和已解决案例，为后续提问提供背景。",
      "en": "Separate current conversation, persistent knowledge and resolved cases."
    },
    {
      "zh": "让经验能够在相似问题中复用。",
      "en": "Made past experience reusable."
    },
    null
  ],
  [
    "agent",
    {
      "zh": "运维工具调用",
      "en": "Operational tools"
    },
    {
      "zh": "接入数据库健康检查、日志分析和系统监控。",
      "en": "Connect database-health checks, log analysis and system monitoring."
    },
    {
      "zh": "让分析能够结合工具返回的信息。",
      "en": "Connected reasoning with tool results."
    },
    null
  ],
  [
    "agent",
    {
      "zh": "工具扩展方式",
      "en": "Tool extensibility"
    },
    {
      "zh": "统一工具的参数、注册和返回结果，连接模型调用与实际操作。",
      "en": "Standardize tool parameters, registration and results to connect models to operations."
    },
    {
      "zh": "方便继续增加检查能力。",
      "en": "Made new checks easier to add."
    },
    null
  ],
  [
    "delivery",
    {
      "zh": "模型与运行环境适配",
      "en": "Model and environment adapters"
    },
    {
      "zh": "整理云端 API 与本地模型调用方式，适配不同后端。",
      "en": "Prepare hosted APIs and local model paths for different backends."
    },
    {
      "zh": "支持按运行条件选择模型。",
      "en": "Enabled model choice to fit the environment."
    },
    null
  ],
  [
    "delivery",
    {
      "zh": "Web 与多端入口",
      "en": "Web and other interfaces"
    },
    {
      "zh": "制作七页 Web 界面、API、命令行与消息适配代码。",
      "en": "Build a seven-page web interface, API, CLI and messaging adapters."
    },
    {
      "zh": "用同一套能力支持不同入口。",
      "en": "Exposed shared capabilities through several interfaces."
    },
    null
  ],
  [
    "delivery",
    {
      "zh": "案例跟踪与分析",
      "en": "Case tracking and analytics"
    },
    {
      "zh": "记录问题、状态、优先级、根因和处理方式，展示案例分布。",
      "en": "Track issues, status, priority, causes and resolutions, with case analytics."
    },
    {
      "zh": "把排查过程整理成可回看的记录。",
      "en": "Made investigations reviewable."
    },
    null
  ],
  [
    "delivery",
    {
      "zh": "训练数据整理",
      "en": "Training-data preparation"
    },
    {
      "zh": "收集交互、已解决案例和人工样本，筛选后导出。",
      "en": "Collect interactions, resolved cases and curated examples, then filter and export them."
    },
    {
      "zh": "支持 Alpaca / ShareGPT 格式。",
      "en": "Supported Alpaca / ShareGPT formats."
    },
    null
  ],
  [
    "delivery",
    {
      "zh": "微调配置准备",
      "en": "Fine-tuning setup"
    },
    {
      "zh": "生成 LoRA / QLoRA 训练配置和启动脚本。",
      "en": "Generate LoRA / QLoRA configuration and launch scripts."
    },
    {
      "zh": "连接数据整理与后续训练。",
      "en": "Connected data preparation to later training."
    },
    null
  ],
  [
    "delivery",
    {
      "zh": "独立部署与公开收尾",
      "en": "Standalone release"
    },
    {
      "zh": "整理配置样例、Docker 部署和使用文档，完成脱敏公开版本。",
      "en": "Prepare configuration examples, Docker deployment and documentation for a sanitized release."
    },
    {
      "zh": "2026 年以 DevOps-MAS 收尾。",
      "en": "Completed the project as DevOps-MAS in 2026."
    },
    null
  ],
  [
    "practice",
    {
      "zh": "独立测试环境",
      "en": "Independent test environment"
    },
    {
      "zh": "整理测试版本发布、镜像拉取、容器依赖与代码替换步骤。",
      "en": "Document test releases, image retrieval, container dependencies and code replacement."
    },
    {
      "zh": "让测试过程能够重复执行。",
      "en": "Made the test procedure repeatable."
    },
    null
  ],
  [
    "practice",
    {
      "zh": "AIME 演示与迭代",
      "en": "AIME demo and iteration"
    },
    {
      "zh": "使用 AIME 制作 OnCallAgent Demo，并辅助版本迭代和代码精简。",
      "en": "Use AIME to build the OnCallAgent demo and support iterations and simplification."
    },
    {
      "zh": "形成能够展示的交互入口。",
      "en": "Created an interactive demonstration."
    },
    null
  ],
  [
    "practice",
    {
      "zh": "显存限制下的迁移",
      "en": "Migration under memory constraints"
    },
    {
      "zh": "将个人服务器上的版本迁到 24 GB 显存的开发机，调整功能与部署。",
      "en": "Move the project from a personal server to a development machine with 24 GB GPU memory."
    },
    {
      "zh": "以本地 GUI 完成实习阶段交付。",
      "en": "Delivered the local GUI at the end of the internship."
    },
    null
  ],
  [
    "practice",
    {
      "zh": "研发提示词模板",
      "en": "Development prompt templates"
    },
    {
      "zh": "整理代码审查、仓库解读、风险检查和提示词生成模板。",
      "en": "Prepare templates for code review, repository analysis, risk checks and prompt writing."
    },
    {
      "zh": "明确输入、分析步骤和输出格式。",
      "en": "Specified inputs, analysis and output formats."
    },
    null
  ],
  [
    "practice",
    {
      "zh": "维护记录与交接",
      "en": "Maintenance notes and handover"
    },
    {
      "zh": "整理开发、联调问题、测试步骤和交付说明。",
      "en": "Document development, integration issues, testing and delivery."
    },
    {
      "zh": "为后续接手和迭代留下上下文。",
      "en": "Preserved context for handover and iteration."
    },
    null
  ]
];
  const kinds = {
  "platform": {
    "zh": "平台维护",
    "en": "Platform"
  },
  "agent": {
    "zh": "Agent 系统",
    "en": "Agent system"
  },
  "delivery": {
    "zh": "产品与数据",
    "en": "Product & data"
  },
  "practice": {
    "zh": "测试与协作",
    "en": "Testing & collaboration"
  }
};

  function renderArchitecture() {
    const m = modules[architecture];
    $('#architecture-detail').innerHTML = `<span class="detail-kind">${escape(t(m.kind))}</span><h3>${escape(t(m.title))}</h3><p>${escape(t(m.body))}</p><ul>${m.points.map((p) => `<li>${escape(t(p))}</li>`).join('')}</ul><p class="detail-result">${escape(t(m.result))}</p>`;
    $$('[data-node]').forEach((b) => {
      const active = b.dataset.node === architecture;
      b.setAttribute('aria-pressed', active);
      b.classList.toggle('selected', active);
    });
  }

  function renderPlatform() {
    const s = states[mode];
    $('#platform-flow').innerHTML = `<div class="state-flow">${s.cells.map((c, i) => `<div class="state-cell"><span>0${i + 1} · ${escape(t(c[0]))}</span><strong>${escape(t(c[1]))}</strong><p>${escape(t(c[2]))}</p></div>`).join('')}</div><p class="state-note">${escape(t(s.note))}</p>`;
    $$('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === mode));
  }

  function renderWalkthrough() {
    const s = scenarios[scenario];
    const current = s.steps[step];
    $('#steps').innerHTML = stepLabels.map((label, i) => `<button data-step="${i}" aria-pressed="${i === step}"><span class="step-num">0${i + 1}</span>${escape(t(label))}</button>`).join('');
    $('#case-query').textContent = t(s.query);
    $('#case-evidence').innerHTML = s.evidence.map((e) => `<span>${escape(t(e))}</span>`).join('');
    $('#case-stage').textContent = `${step + 1} / 5 · ${t(stepLabels[step])}`;
    $('#case-title').textContent = t(current[0]);
    $('#case-description').textContent = t(current[1]);
    $('#case-deliverables').innerHTML = current[2].map((d) => `<li>${escape(t(d))}</li>`).join('');
    $('#next-step').textContent = t(step === 4 ? pair('重新查看', 'Start again') : pair('下一步', 'Next step'));
    [...$('#scenario').options].forEach((o) => { o.textContent = t(scenarios[o.value].name); });
  }

  function renderWork() {
    const query = $('#work-search').value.trim().toLocaleLowerCase();
    const matching = work.filter((item) => (filter === 'all' || item[0] === filter) && (!query || JSON.stringify(item.slice(1)).toLocaleLowerCase().includes(query)));
    $('#work-count').textContent = t(pair(`显示 ${matching.length} / ${work.length} 项工作`, `${matching.length} of ${work.length} work items`));
    $('#work-items').innerHTML = matching.length ? matching.map((item) => `<article class="work-item"><div><h3>${escape(t(item[1]))}</h3><span class="work-kind">${escape(t(kinds[item[0]]))}</span></div><div><p>${escape(t(item[2]))}</p><p class="work-artifact">${escape(t(item[3]))}</p></div></article>`).join('') : `<p class="no-results">${t(pair('没有匹配的工作项。试试其他关键词或选择“全部”。', 'No matching work items. Try another keyword or choose All.'))}</p>`;
    $$('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.filter === filter));
  }

  function applyLanguage() {
    root.lang = lang;
    $('#language').textContent = lang === 'en' ? '中文' : 'English';
    $('#language').setAttribute('aria-label', lang === 'en' ? '切换为中文' : 'Switch to English');
    $('#work-search').placeholder = t(pair('搜索工作内容', 'Search work'));
    $('#work-search').setAttribute('aria-label', t(pair('搜索工作清单', 'Search work')));
    $('#theme').setAttribute('aria-label', t(pair('切换深浅主题', 'Toggle light and dark theme')));
    $('#close-image').setAttribute('aria-label', t(pair('关闭图片', 'Close image')));
    $$('[data-label-zh]').forEach((element) => {
      element.setAttribute('aria-label', lang === 'en' ? element.dataset.labelEn : element.dataset.labelZh);
    });
    $$('[data-alt-zh]').forEach((element) => {
      element.alt = lang === 'en' ? element.dataset.altEn : element.dataset.altZh;
    });
    document.title = t(pair('字节跳动实习经历 · Weilin Ruan', 'ByteDance internship · Weilin Ruan'));
    renderArchitecture();
    renderPlatform();
    renderWalkthrough();
    renderWork();
    progress();
  }

  function applyTheme() {
    root.dataset.theme = theme;
    $('#theme').setAttribute('aria-pressed', theme === 'dark');
  }

  function progress() {
    const max = document.documentElement.scrollHeight - innerHeight;
    $('#reading-progress').style.width = `${max > 0 ? Math.min(100, Math.max(0, scrollY / max * 100)) : 0}%`;
  }

  $('#language').addEventListener('click', () => {
    lang = lang === 'en' ? 'zh-CN' : 'en';
    save('rwlinno-language', lang === 'en' ? 'en' : 'zh');
    applyLanguage();
  });
  $('#theme').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    save('rwlinno-theme', theme);
    applyTheme();
  });
  $$('[data-node]').forEach((b) => b.addEventListener('click', () => { architecture = b.dataset.node; renderArchitecture(); }));
  $$('[data-mode]').forEach((b) => b.addEventListener('click', () => { mode = b.dataset.mode; renderPlatform(); }));
  $('#scenario').addEventListener('change', (e) => { scenario = e.target.value; step = 0; renderWalkthrough(); });
  $('#steps').addEventListener('click', (e) => {
    const button = e.target.closest('[data-step]');
    if (button) { step = Number(button.dataset.step); renderWalkthrough(); $('#steps').querySelector(`[data-step="${step}"]`).focus({ preventScroll: true }); }
  });
  $('#next-step').addEventListener('click', () => { step = (step + 1) % 5; renderWalkthrough(); });
  $$('[data-filter]').forEach((b) => b.addEventListener('click', () => { filter = b.dataset.filter; renderWork(); progress(); }));
  $('#work-search').addEventListener('input', () => { renderWork(); progress(); });

  const dialog = $('#image-dialog');
  $$('.image-button').forEach((b) => b.addEventListener('click', () => {
    $('#dialog-image').src = b.dataset.image;
    $('#dialog-image').alt = b.querySelector('img').alt;
    dialog.showModal();
  }));
  $('#close-image').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }
  });

  const navLinks = $$('.contents nav a');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (!visible) return;
      navLinks.forEach((a) => {
        const active = a.hash === `#${visible.target.id}`;
        a.classList.toggle('active', active);
        if (active) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-90px 0px -65% 0px', threshold: 0 });
    navLinks.forEach((a) => observer.observe($(a.hash)));
  }
  window.addEventListener('scroll', progress, { passive: true });
  window.addEventListener('resize', progress);
  window.addEventListener('load', progress);
  applyTheme();
  applyLanguage();
})();
