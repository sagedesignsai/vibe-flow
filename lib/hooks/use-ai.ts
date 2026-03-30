import { useCallback, useState } from 'react'
import { UIMessage } from 'ai'

interface AIStreamOptions {
  onChunk?: (chunk: any) => void
  onComplete?: (messages: UIMessage[]) => void
  onError?: (error: Error) => void
}

export function useDesignAI(options?: AIStreamOptions) {
  const [messages, setMessages] = useState<UIMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const streamDesign = useCallback(
    async (prompt: string) => {
      setIsLoading(true)
      setError(null)

      try {
        const response = await fetch('/api/design', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages, prompt }),
        })

        if (!response.ok) throw new Error('Design stream failed')

        if (!response.body) throw new Error('No response body')

        const reader = response.body.getReader()
        const decoder = new TextDecoder()
        let buffer = ''
        let accumulatedMessages: UIMessage[] = [...messages]

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split('\n')
          buffer = lines.pop() || ''

          for (const line of lines) {
            const trimmed = line.trim()
            if (trimmed.startsWith('data:')) {
              const data = trimmed.slice(5).trim()
              if (data === '[DONE]') continue

              try {
                const chunk = JSON.parse(data)
                options?.onChunk?.(chunk)
              } catch {
                // Skip invalid JSON
              }
            }
          }
        }

        setMessages(accumulatedMessages)
        options?.onComplete?.(accumulatedMessages)
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Unknown error')
        setError(error)
        options?.onError?.(error)
      } finally {
        setIsLoading(false)
      }
    },
    [messages, options]
  )

  const clearMessages = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  return {
    messages,
    isLoading,
    error,
    streamDesign,
    clearMessages,
  }
}

export function useLogicAI(options?: AIStreamOptions) {
  const [messages, setMessages] = useState<UIMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const streamLogic = useCallback(
    async (prompt: string) => {
      setIsLoading(true)
      setError(null)

      try {
        const response = await fetch('/api/logic', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages, prompt }),
        })

        if (!response.ok) throw new Error('Logic stream failed')

        if (!response.body) throw new Error('No response body')

        const reader = response.body.getReader()
        const decoder = new TextDecoder()
        let buffer = ''

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split('\n')
          buffer = lines.pop() || ''

          for (const line of lines) {
            const trimmed = line.trim()
            if (trimmed.startsWith('data:')) {
              const data = trimmed.slice(5).trim()
              if (data === '[DONE]') continue

              try {
                const chunk = JSON.parse(data)
                options?.onChunk?.(chunk)
              } catch {
                // Skip invalid JSON
              }
            }
          }
        }

        options?.onComplete?.(messages)
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Unknown error')
        setError(error)
        options?.onError?.(error)
      } finally {
        setIsLoading(false)
      }
    },
    [messages, options]
  )

  return {
    messages,
    isLoading,
    error,
    streamLogic,
  }
}

export function useCodeGeneration(options?: AIStreamOptions) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const generateCode = useCallback(
    async (designData: any, logicData: any) => {
      setIsGenerating(true)
      setError(null)

      try {
        const response = await fetch('/api/generate-code', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ designData, logicData, messages: [] }),
        })

        if (!response.ok) throw new Error('Code generation failed')

        if (!response.body) throw new Error('No response body')

        const reader = response.body.getReader()
        const decoder = new TextDecoder()
        let buffer = ''

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split('\n')
          buffer = lines.pop() || ''

          for (const line of lines) {
            const trimmed = line.trim()
            if (trimmed.startsWith('data:')) {
              const data = trimmed.slice(5).trim()
              if (data === '[DONE]') continue

              try {
                const chunk = JSON.parse(data)
                options?.onChunk?.(chunk)
              } catch {
                // Skip invalid JSON
              }
            }
          }
        }

        options?.onComplete?.([])
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Unknown error')
        setError(error)
        options?.onError?.(error)
      } finally {
        setIsGenerating(false)
      }
    },
    [options]
  )

  return {
    isGenerating,
    error,
    generateCode,
  }
}
