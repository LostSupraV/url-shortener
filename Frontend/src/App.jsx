import React, { useState } from 'react';
import axios from 'axios';
import { Copy, Check, Loader } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

const App = () => {
  const [fullUrl, setFullUrl] = useState('')
  const [customCode, setCustomCode] = useState('')
  const [generatedUrl, setGeneratedUrl] = useState(null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const handleGenerateUrl = async (e) => {
    e.preventDefault()
    setError('')
    setGeneratedUrl(null)

    if (!fullUrl.trim()) {
      setError('URL is required')
      return
    }

    if (!/^https?:\/\//.test(fullUrl)) {
      setError('Please enter a valid URL (starting with http:// or https://)')
      return
    }

    try {
      setLoading(true)
      const payload = { full_url: fullUrl }
      if (customCode.trim()) payload.short_url = customCode

      const response = await axios.post(`${API_BASE_URL}/api/create`, payload)
      const data = response.data
      setGeneratedUrl(`${API_BASE_URL}/api/${data.short_url}`)

      setFullUrl('')
      setCustomCode('')
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Error generating URL')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">URL Shortener</h1>
        <p className="text-gray-600 text-center mb-6">Create short, shareable links instantly</p>

        <form onSubmit={handleGenerateUrl} className="space-y-4">
          {/* Full URL Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full URL <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="https://example.com/very/long/url"
              value={fullUrl}
              onChange={(e) => setFullUrl(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Custom Short URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Custom Short URL (Optional)
            </label>
            <input
              type="text"
              placeholder="my-link (leave blank for auto-generated)"
              value={customCode}
              onChange={(e) => setCustomCode(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          {/* Generate Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-2 px-4 rounded-lg hover:shadow-lg transition-shadow disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Generate Short URL'
            )}
          </button>
        </form>

        {/* Generated URL */}
        {generatedUrl && (
          <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-gray-600 mb-3">Your short URL is ready:</p>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={generatedUrl}
                readOnly
                className="flex-1 px-3 py-2 bg-white border border-green-300 rounded text-sm text-gray-800 focus:outline-none"
              />
              <button
                onClick={handleCopy}
                className="bg-green-500 hover:bg-green-600 text-white p-2 rounded transition-colors"
                title="Copy to clipboard"
              >
                {copied ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            {copied && (
              <p className="text-green-600 text-xs mt-2">✓ Copied to clipboard!</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
