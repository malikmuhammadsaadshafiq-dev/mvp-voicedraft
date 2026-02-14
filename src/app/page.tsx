'use client'

import { useState, useEffect, useMemo } from 'react'
import { Mic, Plus, Search, Settings, BarChart3, Home, Upload, X, Moon, Sun, Download, User } from 'lucide-react'
import { VoiceCard } from '@/components/VoiceCard'
import { Toast } from '@/components/Toast'
import { SkeletonCard } from '@/components/SkeletonCard'
import { cn } from '@/lib/utils'

interface VoiceDraft {
  id: string
  title: string
  transcript: string
  structuredDraft: string
  seoKeywords: string[]
  status: 'processing' | 'draft' | 'published'
  platform?: 'ghost' | 'substack'
  duration: number
  createdAt: string
  wordCount: number
}

const initialDrafts: VoiceDraft[] = [
  {
    id: '1',
    title: 'Q4 Marketing Strategy Brain Dump',
    transcript: 'Okay so I was thinking about the holiday campaign and honestly we need to focus more on retention rather than acquisition. The CAC is just too high right now. Maybe we do a 12 days of Christmas series? Or something with user generated content. I saw Notion doing something similar and it performed really well. We should also consider LinkedIn ads for B2B.',
    structuredDraft: '## Q4 Marketing Strategy: Retention-Focused Holiday Campaign\n\n### The Challenge: Rising CAC\nOur customer acquisition costs have reached unsustainable levels. We need to pivot...\n\n### Proposed Solution: 12 Days of Christmas\nInspired by Notion\'s successful UGC campaign...\n\n### Channel Strategy\n- LinkedIn Ads for B2B segment\n- User-generated content initiative',
    seoKeywords: ['holiday marketing', 'CAC optimization', 'retention strategy', 'UGC campaigns'],
    status: 'published',
    platform: 'ghost',
    duration: 245,
    createdAt: '2024-03-15T10:30:00Z',
    wordCount: 450,
  },
  {
    id: '2',
    title: 'Technical Architecture Review: Microservices',
    transcript: 'We need to discuss the monolith versus microservices debate again. The current latency on the API gateway is killing us. I think we should break out the payment service first, then authentication. But we need to be careful about distributed tracing. Sarah mentioned something about AWS App Mesh that might be worth looking into.',
    structuredDraft: '## Microservices Migration Strategy\n\n### Current Pain Points\n- API Gateway latency issues\n- Monolithic constraints\n\n### Phase 1: Payment Service Extraction\nIsolate payment processing to reduce risk...\n\n### Phase 2: Authentication Service\nCentralize auth with OAuth 2.0...\n\n### Infrastructure Considerations\nAWS App Mesh for service discovery',
    seoKeywords: ['microservices', 'API gateway', 'distributed systems', 'AWS App Mesh'],
    status: 'draft',
    duration: 312,
    createdAt: '2024-03-14T14:20:00Z',
    wordCount: 380,
  },
  {
    id: '3',
    title: 'Podcast Episode 12: Solo Founder Mental Models',
    transcript: 'Today I want to talk about decision making as a solo founder. When you don\'t have a co-founder to bounce ideas off, you need systems. I use something called the RICE framework for features, but for strategic decisions I use Jeff Bezos\'s regret minimization framework. Also, the 37signals approach to calm company building really resonates.',
    structuredDraft: '## Decision Making Systems for Solo Founders\n\n### The Isolation Challenge\nWithout a co-founder, decision fatigue is real...\n\n### Framework 1: RICE Scoring\nReach, Impact, Confidence, Effort...\n\n### Framework 2: Regret Minimization\nBezos\'s approach to long-term thinking...\n\n### The Calm Company Philosophy\n37signals\' alternative to hustle culture',
    seoKeywords: ['solo founder', 'decision making', 'RICE framework', 'startup mental models'],
    status: 'draft',
    duration: 480,
    createdAt: '2024-03-13T09:15:00Z',
    wordCount: 520,
  },
  {
    id: '4',
    title: 'Client Feedback: TechStart Inc Integration',
    transcript: 'Just got off the call with Sarah Chen from TechStart. They love the new dashboard but the CSV export is broken for files over 50MB. Also they need SAML SSO by end of quarter or they\'re churning. The API documentation is confusing around webhooks. We need to prioritize the SSO integration immediately.',
    structuredDraft: '## TechStart Inc: Critical Feedback & Action Items\n\n### Positive Feedback\n- New dashboard receiving praise\n- UX improvements acknowledged\n\n### Critical Issues\n#### 1. CSV Export Failure\nFiles >50MB causing timeouts...\n\n#### 2. SAML SSO Requirement\nDealbreaker for Q2 renewal...\n\n#### 3. Documentation Gaps\nWebhook configuration unclear',
    seoKeywords: ['client feedback', 'SAML SSO', 'enterprise SaaS', 'API documentation'],
    status: 'published',
    platform: 'substack',
    duration: 180,
    createdAt: '2024-03-12T16:45:00Z',
    wordCount: 290,
  },
  {
    id: '5',
    title: 'Competitor Analysis: Notion vs Obsidian',
    transcript: 'Been analyzing the PKM space. Notion is winning on collaboration but losing on speed. Obsidian is the opposite - fast but terrible for teams. There\'s a gap in the market for something that\'s both fast and collaborative. Logseq is interesting but the UI is too technical. We should position ourselves as the middle ground.',
    structuredDraft: '## PKM Market Analysis: Finding the Gap\n\n### Notion\n**Strengths:** Collaboration, templates\n**Weaknesses:** Speed, offline access\n\n### Obsidian\n**Strengths:** Speed, local-first\n**Weaknesses:** Collaboration, learning curve\n\n### The Opportunity\nFast + Collaborative positioning\n\n### Logseq Analysis\nTechnical barrier too high for mainstream',
    seoKeywords: ['productivity tools', 'PKM', 'competitive analysis', 'Notion alternative'],
    status: 'draft',
    duration: 395,
    createdAt: '2024-03-11T11:20:00Z',
    wordCount: 410,
  },
  {
    id: '6',
    title: 'Investor Update: March 2024',
    transcript: 'Revenue is up 40% month over month. Burn rate is stable at 120K. We hired two senior engineers and the product velocity has doubled. Churn is concerning at 5% though. We need to focus on retention this quarter. The Series A conversations are progressing well with Bessemer and Accel showing interest.',
    structuredDraft: '## March 2024 Investor Update\n\n### Financial Metrics\n- MRR Growth: +40% MoM\n- Burn Rate: $120K/month (stable)\n- Runway: 18 months\n\n### Team Growth\n- 2 Senior Engineers hired\n- Velocity increased 2x\n\n### Concerns\nChurn at 5% - implementing retention initiatives...\n\n### Funding Update\nSeries A discussions with Bessemer, Accel',
    seoKeywords: ['investor update', 'SaaS metrics', 'startup funding', 'MRR growth'],
    status: 'published',
    platform: 'ghost',
    duration: 267,
    createdAt: '2024-03-10T13:00:00Z',
    wordCount: 340,
  },
  {
    id: '7',
    title: 'User Interview: Design Agency Workflow',
    transcript: 'Talked to Marcus from Studio Nine. They\'re using our tool for client presentations but the Figma integration is clunky. They want real-time sync and better commenting. Also mentioned they need white-label options for client-facing exports. This could be a whole new revenue stream if we build it right.',
    structuredDraft: '## User Research: Design Agency Use Case\n\n### Current Workflow\nUsing tool for client presentations...\n\n### Pain Points\n#### Figma Integration\nCurrent sync is manual and error-prone...\n\n#### Missing Features\n- Real-time collaboration\n- White-label exports\n- Client commenting\n\n### Opportunity Assessment\nWhite-label tier could justify $50/seat pricing',
    seoKeywords: ['user research', 'design agencies', 'Figma integration', 'white-label SaaS'],
    status: 'draft',
    duration: 420,
    createdAt: '2024-03-09T15:30:00Z',
    wordCount: 480,
  },
  {
    id: '8',
    title: 'API Documentation Overhaul Plan',
    transcript: 'Our docs are terrible. Developers are complaining on Twitter. We need to switch to Mintlify or ReadMe. The webhook documentation especially needs work - no examples, no retry logic explained. Also need to add SDKs for Python and Ruby. The OpenAPI spec is out of date by three versions.',
    structuredDraft: '## Developer Experience Overhaul\n\n### Current State Analysis\n- Documentation gaps causing support tickets\n- Outdated OpenAPI spec (v3 behind)\n- Missing code examples\n\n### Platform Migration\nEvaluate Mintlify vs ReadMe...\n\n### Content Improvements\n#### Webhooks\n- Retry logic with exponential backoff\n- Event type catalog\n- Signature verification examples\n\n### SDK Roadmap\nPython and Ruby SDKs Q2 priority',
    seoKeywords: ['developer experience', 'API documentation', 'webhooks', 'SDK development'],
    status: 'processing',
    duration: 315,
    createdAt: '2024-03-08T10:15:00Z',
    wordCount: 360,
  },
  {
    id: '9',
    title: 'Team Retrospective: November Sprint',
    transcript: 'Sprint velocity was good but we carried over too many tickets. The scope creep on the analytics feature was unacceptable. We need stricter definition of done. Also, the deploy pipeline broke twice which killed productivity. On the positive side, the new design system is speeding up frontend work significantly.',
    structuredDraft: '## November Sprint Retrospective\n\n### What Went Well\n- Design system adoption accelerating development\n- Sprint velocity maintained\n\n### What Went Wrong\n#### Scope Creep\nAnalytics feature expanded without ticket updates...\n\n#### Infrastructure Issues\nPipeline failures caused 4 hours downtime...\n\n### Action Items\n1. Stricter Definition of Done checklist\n2. Deploy pipeline redundancy\n3. Scope change protocol',
    seoKeywords: ['agile retrospective', 'sprint planning', 'scope creep', 'devops'],
    status: 'draft',
    duration: 285,
    createdAt: '2024-03-07T16:00:00Z',
    wordCount: 320,
  },
  {
    id: '10',
    title: 'Email Newsletter Hook Ideas',
    transcript: 'Need better open rates. Current subject lines are too corporate. We should try pattern interrupts like "I was wrong about..." or "The uncomfortable truth about SaaS pricing." Also, storytelling openings work better than jumping straight to the lesson. Maybe try a contrarian take on product-led growth?',
    structuredDraft: '## Newsletter Subject Line Testing\n\n### Current Performance\nOpen rates declining - too corporate tone...\n\n### New Approaches\n#### Pattern Interrupts\n- "I was wrong about..."\n- "The uncomfortable truth..."\n\n#### Storytelling Framework\nHook → Conflict → Resolution → Lesson\n\n### Content Pillars\nContrarian takes on PLG\nBehind-the-scenes failures\nMicro-SaaS case studies',
    seoKeywords: ['email marketing', 'copywriting', 'newsletter growth', 'subject lines'],
    status: 'published',
    platform: 'substack',
    duration: 195,
    createdAt: '2024-03-06T09:45:00Z',
    wordCount: 280,
  },
  {
    id: '11',
    title: 'Feature Prioritization Using RICE',
    transcript: 'Going through the backlog with the RICE framework. The AI summarization feature has high reach but uncertain impact. The mobile app is high confidence but only affects 20% of users. We should probably prioritize the API rate limit increases - high impact, easy to implement, affects all enterprise customers.',
    structuredDraft: '## Q2 Feature Prioritization: RICE Analysis\n\n### Scoring Methodology\nReach × Impact × Confidence ÷ Effort\n\n### Top Candidates\n#### 1. API Rate Limit Increase\nR: 100 (enterprise users)\nI: 8 (blocking deals)\nC: 9 (straightforward)\nE: 2 (config change)\n**Score: 3600**\n\n#### 2. AI Summarization\nR: 1000 (all users)\nI: 4 (nice to have)\nC: 5 (uncertain)\nE: 8 (complex ML)\n**Score: 250**\n\n### Recommendation\nPrioritize API limits, deprioritize AI for now',
    seoKeywords: ['product management', 'RICE framework', 'feature prioritization', 'roadmap planning'],
    status: 'draft',
    duration: 340,
    createdAt: '2024-03-05T14:20:00Z',
    wordCount: 390,
  },
  {
    id: '12',
    title: 'Onboarding Flow Optimization',
    transcript: 'Drop-off is happening at step 3 of the onboarding. The API key generation is confusing users. They don\'t understand why they need it. We should delay that until they\'ve had their first success moment. Maybe show the dashboard first, then gently introduce the API concept after they\'ve created their first project.',
    structuredDraft: '## Onboarding Optimization: Reducing Step 3 Drop-off\n\n### Current Friction Point\nAPI key generation confusing new users...\n\n### Proposed Solution\n#### New Flow\n1. Welcome + Quick Win\n2. Dashboard Preview\n3. First Project Creation\n4. **Delayed:** API Key Setup (with context)\n\n### Success Metrics\n- Step 3 completion rate (target: 80%)\n- Time to first value\n- 7-day retention',
    seoKeywords: ['user onboarding', 'product optimization', 'activation metrics', 'UX design'],
    status: 'processing',
    duration: 275,
    createdAt: '2024-03-04T11:30:00Z',
    wordCount: 310,
  },
]

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [items, setItems] = useState<VoiceDraft[]>(initialDrafts)
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'title' | 'status'>('date')
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null)
  const [darkMode, setDarkMode] = useState(true)
  const [userName, setUserName] = useState('Alex Rivera')
  const [showAddModal, setShowAddModal] = useState(false)
  const [formData, setFormData] = useState({ title: '', transcript: '' })
  const [formErrors, setFormErrors] = useState<{ title?: string; transcript?: string }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('voicedrafts')
    if (saved) {
      try {
        setItems(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to parse saved drafts')
      }
    }
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    localStorage.setItem('voicedrafts', JSON.stringify(items))
  }, [items])

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.remove('light-mode')
    } else {
      document.documentElement.classList.add('light-mode')
    }
  }, [darkMode])

  const filteredItems = useMemo(() => {
    let filtered = items.filter((item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.transcript.toLowerCase().includes(searchQuery.toLowerCase())
    )

    filtered.sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      } else if (sortBy === 'title') {
        return a.title.localeCompare(b.title)
      } else if (sortBy === 'status') {
        const statusOrder = { published: 0, draft: 1, processing: 2 }
        return statusOrder[a.status] - statusOrder[b.status]
      }
      return 0
    })

    return filtered
  }, [items, searchQuery, sortBy])

  const handleDelete = (id: string) => {
    setDeletingId(id)
    setTimeout(() => {
      setItems((prev) => prev.filter((i) => i.id !== id))
      setDeletingId(null)
      setToast({ message: 'Draft deleted successfully', type: 'success' })
    }, 300)
  }

  const handlePublish = (id: string, platform: 'ghost' | 'substack') => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'published' as const, platform } : item
      )
    )
    setToast({ message: `Published to ${platform === 'ghost' ? 'Ghost' : 'Substack'}`, type: 'success' })
  }

  const validateForm = () => {
    const errors: { title?: string; transcript?: string } = {}
    if (!formData.title.trim() || formData.title.length < 3) {
      errors.title = 'Title must be at least 3 characters'
    }
    if (!formData.transcript.trim() || formData.transcript.length < 10) {
      errors.transcript = 'Transcript must be at least 10 characters'
    }
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    
    setTimeout(() => {
      const newDraft: VoiceDraft = {
        id: Date.now().toString(),
        title: formData.title,
        transcript: formData.transcript,
        structuredDraft: '## Processing...\n\nAI is structuring your content into H2/H3 sections with SEO optimization.',
        seoKeywords: ['processing', 'draft', 'new content'],
        status: 'processing',
        duration: Math.floor(Math.random() * 300) + 60,
        createdAt: new Date().toISOString(),
        wordCount: formData.transcript.split(' ').length,
      }
      
      setItems((prev) => [newDraft, ...prev])
      setFormData({ title: '', transcript: '' })
      setShowAddModal(false)
      setIsSubmitting(false)
      setToast({ message: 'Voice memo uploaded! Processing...', type: 'success' })

      setTimeout(() => {
        setItems((prev) =>
          prev.map((item) =>
            item.id === newDraft.id
              ? {
                  ...item,
                  status: 'draft',
                  structuredDraft: `## ${formData.title}\n\n### Key Points\n${formData.transcript.slice(0, 100)}...\n\n### Action Items\n- Review and edit\n- Add SEO keywords\n- Publish to platform`,
                  seoKeywords: ['voice memo', 'content creation', 'blog draft', 'productivity'],
                }
              : item
          )
        )
        setToast({ message: 'Draft ready for editing!', type: 'success' })
      }, 3000)
    }, 1000)
  }

  const handleExport = () => {
    const dataStr = JSON.stringify(items, null, 2)
    navigator.clipboard.writeText(dataStr)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }

  const stats = {
    total: items.length,
    published: items.filter((i) => i.status === 'published').length,
    drafts: items.filter((i) => i.status === 'draft').length,
    processing: items.filter((i) => i.status === 'processing').length,
    avgWords: Math.round(items.reduce((acc, i) => acc + i.wordCount, 0) / (items.length || 1)),
  }

  return (
    <div className={cn('mesh-bg min-h-screen text-white', !darkMode && 'light-mode')}>
      <nav className="sticky top-0 z-40 bg-[#0f172a]/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-violet-500 flex items-center justify-center">
              <Mic className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">VoiceDraft</span>
          </div>
          
          <div className="flex items-center gap-1 bg-white/5 rounded-full p-1">
            <button
              onClick={() => setActiveTab('home')}
              className={cn(
                'px-4 py-1.5 rounded-full text-sm font-medium transition-all',
                activeTab === 'home'
                  ? 'bg-white/10 text-white'
                  : 'text-white/60 hover:text-white'
              )}
            >
              <span className="flex items-center gap-2">
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Home</span>
              </span>
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={cn(
                'px-4 py-1.5 rounded-full text-sm font-medium transition-all',
                activeTab === 'dashboard'
                  ? 'bg-white/10 text-white'
                  : 'text-white/60 hover:text-white'
              )}
            >
              <span className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={cn(
                'px-4 py-1.5 rounded-full text-sm font-medium transition-all',
                activeTab === 'settings'
                  ? 'bg-white/10 text-white'
                  : 'text-white/60 hover:text-white'
              )}
            >
              <span className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">Settings</span>
              </span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {activeTab === 'home' && (
          <div className="space-y-8 fade-in-up" style={{ '--delay': '0.1s' } as React.CSSProperties}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold tracking-tight mb-2">Your Voice Drafts</h1>
                <p className="text-white/60">Transform rambling thoughts into structured content</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-violet-500 text-white font-medium shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                <Plus className="w-5 h-5" />
                New Recording
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  type="text"
                  placeholder="Search drafts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-pink-500/50 focus:ring-2 focus:ring-pink-500/20 transition-all"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'date' | 'title' | 'status')}
                className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-pink-500/50 cursor-pointer"
              >
                <option value="date" className="bg-slate-900">Sort by Date</option>
                <option value="title" className="bg-slate-900">Sort by Title</option>
                <option value="status" className="bg-slate-900">Sort by Status</option>
              </select>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="text-center py-20 fade-in-up">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center">
                  <Mic className="w-10 h-10 text-white/40" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No drafts yet</h3>
                <p className="text-white/60 mb-6">Upload your first voice memo to get started</p>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-violet-500 text-white font-medium shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 hover:-translate-y-0.5 active:scale-95 transition-all"
                >
                  Add Your First Recording
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item, index) => (
                  <div
                    key={item.id}
                    className="fade-in-up"
                    style={{ '--delay': `${index * 0.05}s` } as React.CSSProperties}
                  >
                    <VoiceCard
                      draft={item}
                      onDelete={handleDelete}
                      onPublish={handlePublish}
                      deletingId={deletingId}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-8 fade-in-up" style={{ '--delay': '0.1s' } as React.CSSProperties}>
            <div>
              <h1 className="text-4xl font-bold tracking-tight mb-2">Dashboard</h1>
              <p className="text-white/60">Overview of your content creation</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white/[.07] backdrop-blur-xl rounded-2xl border border-white/[.1] p-6 hover:shadow-lg hover:shadow-pink-500/10 transition-all">
                <div className="text-white/60 text-sm mb-1">Total Drafts</div>
                <div className="text-3xl font-bold">{stats.total}</div>
                <div className="mt-2 text-sm text-green-400">+12% this month</div>
              </div>
              <div className="bg-white/[.07] backdrop-blur-xl rounded-2xl border border-white/[.1] p-6 hover:shadow-lg hover:shadow-pink-500/10 transition-all">
                <div className="text-white/60 text-sm mb-1">Published</div>
                <div className="text-3xl font-bold text-green-400">{stats.published}</div>
                <div className="mt-2 text-sm text-white/60">{Math.round((stats.published / stats.total) * 100) || 0}% completion rate</div>
              </div>
              <div className="bg-white/[.07] backdrop-blur-xl rounded-2xl border border-white/[.1] p-6 hover:shadow-lg hover:shadow-pink-500/10 transition-all">
                <div className="text-white/60 text-sm mb-1">In Progress</div>
                <div className="text-3xl font-bold text-amber-400">{stats.drafts + stats.processing}</div>
                <div className="mt-2 text-sm text-white/60">{stats.processing} processing</div>
              </div>
              <div className="bg-white/[.07] backdrop-blur-xl rounded-2xl border border-white/[.1] p-6 hover:shadow-lg hover:shadow-pink-500/10 transition-all">
                <div className="text-white/60 text-sm mb-1">Avg Word Count</div>
                <div className="text-3xl font-bold">{stats.avgWords}</div>
                <div className="mt-2 text-sm text-white/60">Per draft</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white/[.07] backdrop-blur-xl rounded-2xl border border-white/[.1] p-6">
                <h3 className="text-lg font-semibold mb-4">Status Breakdown</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white/70">Published</span>
                      <span className="text-white">{stats.published}</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500 rounded-full transition-all"
                        style={{ width: `${(stats.published / stats.total) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white/70">Drafts</span>
                      <span className="text-white">{stats.drafts}</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full transition-all"
                        style={{ width: `${(stats.drafts / stats.total) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white/70">Processing</span>
                      <span className="text-white">{stats.processing}</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-500 rounded-full transition-all"
                        style={{ width: `${(stats.processing / stats.total) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/[.07] backdrop-blur-xl rounded-2xl border border-white/[.1] p-6">
                <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {items.slice(0, 5).map((item) => (
                    <div key={item.id} className="flex items-center gap-3 text-sm">
                      <div className={cn(
                        'w-2 h-2 rounded-full',
                        item.status === 'published' ? 'bg-green-500' :
                        item.status === 'processing' ? 'bg-amber-500' : 'bg-blue-500'
                      )} />
                      <span className="text-white/80 truncate flex-1">{item.title}</span>
                      <span className="text-white/40 text-xs">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-8 fade-in-up" style={{ '--delay': '0.1s' } as React.CSSProperties}>
            <div>
              <h1 className="text-4xl font-bold tracking-tight mb-2">Settings</h1>
              <p className="text-white/60">Manage your preferences and account</p>
            </div>

            <div className="max-w-2xl space-y-6">
              <div className="bg-white/[.07] backdrop-blur-xl rounded-2xl border border-white/[.1] p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Display Name</h3>
                      <p className="text-sm text-white/60">Used for bylines and exports</p>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-pink-500/50 w-48"
                  />
                </div>
              </div>

              <div className="bg-white/[.07] backdrop-blur-xl rounded-2xl border border-white/[.1] p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                      {darkMode ? <Moon className="w-5 h-5 text-white" /> : <Sun className="w-5 h-5 text-white" />}
                    </div>
                    <div>
                      <h3 className="font-semibold">Dark Mode</h3>
                      <p className="text-sm text-white/60">Toggle between light and dark themes</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={cn(
                      'w-14 h-7 rounded-full transition-colors relative',
                      darkMode ? 'bg-pink-500' : 'bg-white/20'
                    )}
                  >
                    <div
                      className={cn(
                        'absolute top-1 w-5 h-5 rounded-full bg-white transition-all',
                        darkMode ? 'left-8' : 'left-1'
                      )}
                    />
                  </button>
                </div>
              </div>

              <div className="bg-white/[.07] backdrop-blur-xl rounded-2xl border border-white/[.1] p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                      <Download className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Export Data</h3>
                      <p className="text-sm text-white/60">Download all your drafts as JSON</p>
                    </div>
                  </div>
                  <button
                    onClick={handleExport}
                    className="px-4 py-2 rounded-lg bg-white/10 text-white font-medium hover:bg-white/20 active:scale-95 transition-all"
                  >
                    Export
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-slate-900 border border-white/10 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-fade-in-up">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Upload Voice Memo</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Title <span className="text-red-400">*</span></label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Q4 Strategy Brain Dump"
                  className={cn(
                    'w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-pink-500/50 transition-all',
                    formErrors.title ? 'border-red-500' : 'border-white/10'
                  )}
                />
                {formErrors.title && (
                  <p className="mt-1 text-sm text-red-400">{formErrors.title}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Transcript <span className="text-red-400">*</span></label>
                <textarea
                  value={formData.transcript}
                  onChange={(e) => setFormData({ ...formData, transcript: e.target.value })}
                  placeholder="Paste your transcript here..."
                  rows={6}
                  className={cn(
                    'w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-pink-500/50 transition-all resize-none',
                    formErrors.transcript ? 'border-red-500' : 'border-white/10'
                  )}
                />
                {formErrors.transcript && (
                  <p className="mt-1 text-sm text-red-400">{formErrors.transcript}</p>
                )}
                <p className="mt-2 text-xs text-white/40">
                  Tip: Paste raw transcript from Whisper or any voice-to-text service
                </p>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-3 rounded-xl border border-white/10 text-white font-medium hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-violet-500 text-white font-medium shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 hover:-translate-y-0.5 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Upload className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      Upload & Process
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}