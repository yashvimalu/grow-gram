import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Wrench } from 'lucide-react';

interface PlaceholderPageProps {
  title: string;
  description: string;
  backTo?: string;
  backLabel?: string;
}

export default function PlaceholderPage({ 
  title, 
  description, 
  backTo = '/', 
  backLabel = 'Back to Home' 
}: PlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-muted rounded-full p-3">
              <Wrench className="h-8 w-8 text-muted-foreground" />
            </div>
          </div>
          <CardTitle className="text-xl">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground text-center">
            This page is coming soon! Continue prompting to have this feature implemented.
          </p>
          <Button asChild className="w-full">
            <Link to={backTo}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              {backLabel}
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
