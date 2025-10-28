import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload as UploadIcon, X, Image as ImageIcon } from "lucide-react"
import { useNavigate } from "react-router-dom"

function Upload() {
  const navigate = useNavigate()
  const [selectedImages, setSelectedImages] = useState([])
  const [isDragging, setIsDragging] = useState(false)

  // Handle file selection
  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files)
    addImages(files)
  }

  // Handle drag and drop
  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)
    const files = Array.from(event.dataTransfer.files)
    addImages(files)
  }

  const handleDragOver = (event) => {
    event.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  // Add images to state
  const addImages = (files) => {
    const imageFiles = files.filter(file => file.type.startsWith('image/'))
    const newImages = imageFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      id: Math.random().toString(36).substr(2, 9)
    }))
    setSelectedImages(prev => [...prev, ...newImages])
  }

  // Remove image
  const removeImage = (id) => {
    setSelectedImages(prev => prev.filter(img => img.id !== id))
  }

  // Analyze images (placeholder for now)
  const handleAnalyze = () => {
    if (selectedImages.length === 0) {
      alert("Please upload at least one image!")
      return
    }
    alert(`Analyzing ${selectedImages.length} image(s)... (AI integration coming soon!)`)
    // TODO: Navigate to ingredients page after AI processing
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-green-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="mb-4"
          >
            ← Back to Home
          </Button>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Upload Fridge Photos 📸
          </h1>
          <p className="text-gray-600">
            Upload photos of your fridge or pantry contents, and our AI will identify the ingredients
          </p>
        </div>

        {/* Upload Area */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Select Images</CardTitle>
            <CardDescription>
              Drag and drop images here, or click to browse
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div
              className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                isDragging 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <UploadIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-lg font-medium text-gray-700 mb-2">
                Drop your images here
              </p>
              <p className="text-sm text-gray-500 mb-4">
                or
              </p>
              <label htmlFor="file-upload">
                <Button variant="outline" asChild>
                  <span>Browse Files</span>
                </Button>
              </label>
              <input
                id="file-upload"
                type="file"
                className="hidden"
                multiple
                accept="image/*"
                onChange={handleFileSelect}
              />
              <p className="text-xs text-gray-400 mt-4">
                Supports: JPG, PNG, WEBP
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Image Previews */}
        {selectedImages.length > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Selected Images ({selectedImages.length})</CardTitle>
              <CardDescription>
                Review your images before analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {selectedImages.map((image) => (
                  <div key={image.id} className="relative group">
                    <img
                      src={image.preview}
                      alt="Preview"
                      className="w-full h-40 object-cover rounded-lg border-2 border-gray-200"
                    />
                    <button
                      onClick={() => removeImage(image.id)}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <Button
            size="lg"
            onClick={handleAnalyze}
            disabled={selectedImages.length === 0}
            className="px-8"
          >
            <ImageIcon className="mr-2 h-5 w-5" />
            Analyze Images ({selectedImages.length})
          </Button>
          {selectedImages.length > 0 && (
            <Button
              size="lg"
              variant="outline"
              onClick={() => setSelectedImages([])}
            >
              Clear All
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Upload