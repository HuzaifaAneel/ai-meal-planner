import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Camera, Upload, ChefHat, Lightbulb, Clock, Leaf } from "lucide-react";
import { useNavigate } from "react-router-dom"

function Home() {
  const navigate = useNavigate();

  const handleUploadClick = () => {
    navigate('/upload')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-green-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            AI Meal Planner 🍽️
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Reduce food waste and simplify meal planning by scanning your fridge
            contents and getting personalized AI-powered recipe recommendations
          </p>

          {/* Main CTA Buttons */}
          <div className="flex gap-4 justify-center flex-wrap">
            <Button
              size="lg"
              className="text-lg px-8 py-6"
              onClick={handleUploadClick}
            >
              <Camera className="mr-2 h-5 w-5" />
              Scan Your Fridge
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6"
              onClick={handleUploadClick}
            >
              <Upload className="mr-2 h-5 w-5" />
              Upload Photos
            </Button>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          <Card>
            <CardHeader>
              <Camera className="h-10 w-10 text-green-600 mb-2" />
              <CardTitle>Smart Scanning</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Use your camera or upload photos to automatically identify
                ingredients in your fridge
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <ChefHat className="h-10 w-10 text-blue-600 mb-2" />
              <CardTitle>AI Recipes</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Get personalized recipe suggestions based on what you already
                have at home
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Clock className="h-10 w-10 text-orange-600 mb-2" />
              <CardTitle>Expiration Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Never waste food again with automatic expiration date tracking
                and reminders
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Leaf className="h-10 w-10 text-green-600 mb-2" />
              <CardTitle>Reduce Waste</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Save money and help the environment by using ingredients before
                they expire
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* How It Works Section */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div>
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">1</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Scan or Upload</h3>
              <p className="text-gray-600">
                Take a photo of your fridge or pantry contents
              </p>
            </div>
            <div>
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">AI Recognition</h3>
              <p className="text-gray-600">
                Our AI identifies all your ingredients automatically
              </p>
            </div>
            <div>
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Get Recipes</h3>
              <p className="text-gray-600">
                Receive personalized recipe recommendations instantly
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-100 mt-20 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>© 2025 AI Meal Planner. Reduce waste, eat better.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
