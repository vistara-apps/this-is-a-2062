import React, { useState } from 'react'
import { X, Bot, Sparkles, RefreshCw, Copy } from 'lucide-react'
import OpenAI from 'openai'

const AIContentGenerator = ({ onGenerate, onClose }) => {
  const [prompt, setPrompt] = useState('')
  const [generatedContent, setGeneratedContent] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [contentType, setContentType] = useState('tweet')
  const [tone, setTone] = useState('professional')

  const contentTypes = [
    { id: 'tweet', label: 'Single Tweet', description: 'A single engaging tweet' },
    { id: 'thread', label: 'Twitter Thread', description: 'Multi-tweet thread' },
    { id: 'promotion', label: 'Promotional', description: 'Product/service promotion' },
    { id: 'engagement', label: 'Engagement', description: 'Question or poll' },
  ]

  const tones = [
    { id: 'professional', label: 'Professional' },
    { id: 'casual', label: 'Casual' },
    { id: 'humorous', label: 'Humorous' },
    { id: 'inspirational', label: 'Inspirational' },
  ]

  const generateContent = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    try {
      // Initialize OpenAI client
      const openai = new OpenAI({
        apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-openai-api-key-here',
        baseURL: "https://openrouter.ai/api/v1",
        dangerouslyAllowBrowser: true,
      })

      const systemPrompt = `You are an expert social media content creator specializing in X (Twitter) content. Create engaging, high-quality content that drives engagement and follows X best practices.

Content Type: ${contentType}
Tone: ${tone}
Guidelines:
- Keep tweets under 280 characters
- Use relevant hashtags (2-3 max)
- Include engaging hooks
- Encourage interaction
- Be authentic and valuable
- For threads, number each tweet (1/n format)
- Use line breaks for readability`

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt }
        ],
        max_tokens: 500,
        temperature: 0.7,
      })

      const content = response.choices[0]?.message?.content || 'Sorry, I couldn\'t generate content. Please try again.'
      setGeneratedContent(content)
    } catch (error) {
      console.error('AI Generation Error:', error)
      setGeneratedContent('Error generating content. Please check your API key and try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleUseContent = () => {
    if (generatedContent) {
      onGenerate(generatedContent)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContent)
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass ai-glow rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Bot className="w-6 h-6 text-accent animate-pulse" />
                <div className="absolute inset-0 animate-glow rounded-full"></div>
              </div>
              <h2 className="text-xl font-bold text-text">AI Content Generator</h2>
            </div>
            <button
              onClick={onClose}
              className="text-muted hover:text-text transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content Type Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-text mb-3">Content Type</label>
            <div className="grid grid-cols-2 gap-3">
              {contentTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setContentType(type.id)}
                  className={`p-3 rounded-lg border text-left transition-all duration-200 ${
                    contentType === type.id
                      ? 'border-accent bg-accent/10 shadow-glow'
                      : 'border-border bg-surface hover:border-accent/50'
                  }`}
                >
                  <p className="font-medium text-text">{type.label}</p>
                  <p className="text-xs text-muted">{type.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Tone Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-text mb-3">Tone</label>
            <div className="flex flex-wrap gap-2">
              {tones.map((toneOption) => (
                <button
                  key={toneOption.id}
                  onClick={() => setTone(toneOption.id)}
                  className={`px-4 py-2 rounded-lg border transition-all duration-200 ${
                    tone === toneOption.id
                      ? 'border-accent bg-accent text-white'
                      : 'border-border bg-surface text-muted hover:text-text hover:border-accent/50'
                  }`}
                >
                  {toneOption.label}
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-text mb-3">
              What would you like to create content about?
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., 'Latest AI trends in 2024', 'Tips for remote work productivity', 'Announcing our new product feature'"
              className="w-full h-24 bg-surface border border-border rounded-lg p-4 text-text placeholder-muted resize-none focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
            />
          </div>

          {/* Generate Button */}
          <button
            onClick={generateContent}
            disabled={!prompt.trim() || isGenerating}
            className="w-full flex items-center justify-center space-x-2 bg-accent hover:bg-accent/80 disabled:bg-muted disabled:cursor-not-allowed text-white py-3 rounded-lg transition-all duration-200 mb-6"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Content</span>
              </>
            )}
          </button>

          {/* Generated Content */}
          {generatedContent && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-text">Generated Content</h3>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center space-x-1 text-muted hover:text-accent transition-colors"
                >
                  <Copy className="w-4 h-4" />
                  <span className="text-sm">Copy</span>
                </button>
              </div>
              
              <div className="bg-surface border border-border rounded-lg p-4">
                <pre className="text-text whitespace-pre-wrap font-sans">{generatedContent}</pre>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleUseContent}
                  className="flex-1 bg-accent hover:bg-accent/80 text-white py-3 rounded-lg transition-all duration-200"
                >
                  Use This Content
                </button>
                <button
                  onClick={generateContent}
                  disabled={isGenerating}
                  className="px-6 bg-surface border border-accent text-accent hover:bg-accent hover:text-white disabled:bg-muted disabled:text-muted disabled:border-muted disabled:cursor-not-allowed py-3 rounded-lg transition-all duration-200"
                >
                  <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AIContentGenerator