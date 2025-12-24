import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, PieChart, BarChart, LineChart, ExternalLink } from 'lucide-react';

export default function ExploreOptions() {
  const openDashboardInPopup = () => {
    window.open('/dashboard.html', '_blank');
  };

  return (
    <div className="min-h-screen bg-background">

      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/investment">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Link>
              </Button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Explore Investment Options</h1>
                <p className="text-sm text-gray-500">Visualize different investment strategies</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" >
          {/* Placeholder Cards for Graphs */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-2 flex items-center"><PieChart className="mr-2 h-5 w-5"/> Risk Allocation</h3>
            <p className="text-sm text-muted-foreground">A pie chart showing risk allocation across different investment plans.</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-2 flex items-center"><BarChart className="mr-2 h-5 w-5"/> Historical Performance</h3>
            <p className="text-sm text-muted-foreground">A bar chart illustrating the historical performance of various green investments.</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-2 flex items-center"><LineChart className="mr-2 h-5 w-5"/> Growth Projections</h3>
            <p className="text-sm text-muted-foreground">A line chart projecting the potential growth of different investment strategies over time.</p>
          </div>
          {/* Investment Dashboard Button */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-2 flex items-center">Investment Dashboard</h3>
            <p className="text-sm text-muted-foreground">Explore the investment dashboard.</p>
             <Button onClick={openDashboardInPopup}>
              View Dashboard <ExternalLink className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 flex justify-center">
          <Button variant="outline" asChild>
            <Link to="/investment">Back to Recommendations</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}