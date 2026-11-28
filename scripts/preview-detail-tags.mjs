#!/usr/bin/env node
/**
 * Report what the detail page's two tag rows will render.
 *
 * Run against the live API so the output reflects real data, not a fixture.
 *
 * Usage: node scripts/preview-detail-tags.mjs [alias...]
 */

const ALIASES = process.argv.slice(2).length > 0 ? process.argv.slice(2) : ['@morluto/rea']

/** The label maps the client uses, mirrored here only for the preview. */
const USES = {
  'agent-orchestration': 'Agent 编排',
  'code-review': '代码审查',
  creator: '内容创作',
  database: '数据库',
  file: '文件管理',
  github: 'GitHub 工作流',
  memory: '记忆',
  notification: '通知',
  office: '办公文档',
  storage: '存储',
  terminal: '终端',
  vision: '视觉',
  'web-search': '网页检索',
}

/** Category labels, mirroring CATEGORY_NAMES in the client. */
const CATS = {
  ai: 'AI',
  automation: '自动化',
  browser: '浏览器',
  content: '内容',
  data: '数据',
  desktop: '桌面端',
  developer: '开发工具',
  interface: '界面',
  knowledge: '知识库',
  media: '媒体',
  network: '网络',
  productivity: '效率',
  security: '安全',
  storage: '存储',
  terminal: '终端',
  ui: 'UI',
  vision: '视觉',
}

for (const alias of ALIASES) {
  const response = await fetch(
    `http://127.0.0.1:3080/dsh-market-next/api/detail?alias=${encodeURIComponent(alias)}`,
  )
  const body = await response.json()
  const payload = body.data?.status === 'found' ? body.data.payload : null
  if (payload === null) {
    console.log(`${alias}: 无详情文档`)
    continue
  }

  const useCases = payload.registry?.tags?.useCases ?? []
  const categories = payload.registry?.tags?.categories ?? []
  const capability = payload.capability?.declared ?? []
  const inferred = capability.length > 0 && capability.every((item) => item.source === 'llm-labels')

  console.log(alias)
  console.log(`  适用场景   ${useCases.map((id) => USES[id] ?? id).join(' · ') || '（无）'}`)
  console.log(`  能力标签   ${categories.map((id) => CATS[id] ?? id).join(' · ') || '（无）'}${inferred ? '  [AI 推断]' : ''}`)
  // The old row rendered each label up to three times; assert that risk is gone.
  const shown = [...useCases, ...categories]
  const duplicates = shown.filter((id, index) => shown.indexOf(id) !== index)
  if (duplicates.length > 0) console.log(`  重复标签   ${[...new Set(duplicates)].join(', ')}`)
}
