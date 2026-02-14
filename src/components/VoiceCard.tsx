'use client'

import { useState } from 'react'
import { Mic, Clock, FileText, Share2, Trash2, CheckCircle, Loader2 } from 'lucide-react'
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

interface VoiceCardProps {
  draft: VoiceDraft
  onDelete: (id: string) => void
  onPublish: (id: string, platform: 'ghost' | 'substack') => void
  deletingId: string | null
}

export function VoiceCard({ draft, onDelete, onPublish, deletingId }: VoiceCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [showPublishMenu, setShowPublishMenu] = useState(false)

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const isDeleting = deletingId === draft.id

  return (
    <div
      className={cn(
        'group bg-white/[.07] backdrop-blur-xl rounded-2xl border border-white/[.1] p-6 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/10 hover:-translate-y-1',
        isDeleting && 'animate-fade-out opacity-0'
      )}
      style={{ animationDelay: `${Math.random() * 0.2}s` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-violet-500 flex items-center justify-center">
            <Mic className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-white text-lg leading-tight">{draft.title}</h3>
            <div className="flex items-center gap-2 text-sm text-white/60 mt-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{formatDuration(draft.duration)}</span>
              <span>•</span>
              <span>{formatDate(draft.createdAt)}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {draft.status === 'published' ? (
            <span className="px-2.5 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-medium flex items-center gap-1">
              <CheckCircle className="w-3 h-3" />
              Published
            </span>
          ) : draft.status === 'processing' ? (
            <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-medium flex items-center gap-1">
              <Loader2 className="w-3 h-3 animate-spin" />
              Processing
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded-full bg-white/10 text-white/70 text-xs font-medium">
              Draft
            </span>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {draft.seoKeywords.slice(0, 3).map((keyword) => (
            <span
              key={keyword}
              className="px-2 py-1 rounded-md bg-white/5 text-white/70 text-xs border border-white/10"
            >
              {keyword}
            </span>
          ))}
          {draft.seoKeywords.length > 3 && (
            <span className="px-2 py-1 text-white/50 text-xs">+{draft.seoKeywords.length - 3}</span>
          )}
        </div>

        <div className="flex items-center gap-4 text-sm text-white/60">
          <div className="flex items-center gap-1.5">
            <FileText className="w-4 h-4" />
            <span>{draft.wordCount.toLocaleString()} words</span>
          </div>
          {draft.platform && (
            <span className="capitalize text-pink-400">{draft.platform}</span>
          )}
        </div>

        {expanded && (
          <div className="mt-4 pt-4 border-t border-white/10 animate-fade-in-up">
            <div className="space-y-3">
              <div>
                <h4 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Transcript Preview</h4>
                <p className="text-sm text-white/70 line-clamp-3">{draft.transcript}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Structured Draft</h4>
                <div className="text-sm text-white/80 whitespace-pre-wrap">{draft.structuredDraft}</div>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 pt-2">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-sm text-pink-400 hover:text-pink-300 font-medium transition-colors"
          >
            {expanded ? 'Show Less' : 'Preview'}
          </button>
          
          {draft.status === 'draft' && (
            <div className="relative">
              <button
                onClick={() => setShowPublishMenu(!showPublishMenu)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-pink-500 to-violet-500 text-white text-sm font-medium shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                <Share2 className="w-4 h-4" />
                Publish
              </button>
              
              {showPublishMenu && (
                <div className="absolute top-full left-0 mt-2 bg-slate-900 border border-white/10 rounded-lg shadow-xl p-1 min-w-[140px] z-10">
                  <button
                    onClick={() => {
                      onPublish(draft.id, 'ghost')
                      setShowPublishMenu(false)
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-white hover:bg-white/10 rounded-md transition-colors"
                  >
                    Publish to Ghost
                  </button>
                  <button
                    onClick={() => {
                      onPublish(draft.id, 'substack')
                      setShowPublishMenu(false)
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-white hover:bg-white/10 rounded-md transition-colors"
                  >
                    Publish to Substack
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            onClick={() => onDelete(draft.id)}
            className="ml-auto p-2 text-white/40 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
            aria-label="Delete draft"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}