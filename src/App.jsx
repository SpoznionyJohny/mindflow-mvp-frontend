import { useState } from 'react'
import axios from 'axios'

function App() {
  const [file, setFile] = useState(null)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleUpload = async (e) => {
    e.preventDefault()
    if (!file) return
    
    setLoading(true)
    const formData = new FormData()
    formData.append('file', file)
    
    try {
      await axios.post('/api/documents/upload_pdf?user_id=test-123', formData)
      setMessage('SUCCESS: PDF uploaded!')
      setFile(null)
    } catch (err) {
      setMessage('ERROR: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!query) return
    
    setLoading(true)
    try {
      const res = await axios.post('/api/search', { query, user_id: 'test-123' })
      setResults(res.data.results || [])
      setMessage('SUCCESS: Found ' + (res.data.results?.length || 0) + ' results')
    } catch (err) {
      setMessage('ERROR: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-indigo-900 mb-2">MindFlow MVP</h1>
        <p className="text-indigo-600 mb-8">Your Intelligent Second Brain</p>
        
        {message && (
          <div className={`p-4 mb-6 rounded-lg ${message.includes('SUCCESS') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {message}
          </div>
        )}
        
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4">Upload PDF</h2>
          <form onSubmit={handleUpload} className="space-y-4">
            <input 
              type="file" 
              accept=".pdf" 
              onChange={(e) => setFile(e.target.files[0])}
              className="block w-full"
            />
            <button 
              type="submit"
              disabled={!file || loading}
              className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-400"
            >
              {loading ? 'Processing...' : 'Upload & Process'}
            </button>
          </form>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4">Semantic Search</h2>
          <form onSubmit={handleSearch} className="space-y-4">
            <input 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your documents..."
              className="w-full p-3 border rounded-lg"
            />
            <button 
              type="submit"
              disabled={!query || loading}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </form>
        </div>
        
        {results.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4">Results</h3>
            {results.map(r => (
              <div key={r.id} className="border-l-4 border-indigo-500 pl-4 py-2 mb-4">
                <h4 className="font-bold">{r.title}</h4>
                <p className="text-gray-600">{r.summary}</p>
                <span className="text-sm text-indigo-600">
                  {(r.similarity * 100).toFixed(1)}% match
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
