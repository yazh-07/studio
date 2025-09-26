import type { Note } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Smile, Meh, Frown } from 'lucide-react';
import { format } from 'date-fns';

type NoteCardProps = {
  note: Note;
};

const SentimentIcon = ({ sentiment }: { sentiment?: string }) => {
  switch (sentiment?.toLowerCase()) {
    case 'positive':
      return <Smile className="h-5 w-5 text-green-500" />;
    case 'negative':
      return <Frown className="h-5 w-5 text-red-500" />;
    case 'neutral':
      return <Meh className="h-5 w-5 text-yellow-500" />;
    default:
      return null;
  }
};

export function NoteCard({ note }: NoteCardProps) {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardDescription>
            {format(note.createdAt, 'PPP')}
          </CardDescription>
          {note.sentiment && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <SentimentIcon sentiment={note.sentiment.sentiment} />
              <span>{note.sentiment.sentiment}</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="line-clamp-4">{note.content}</p>
      </CardContent>
      <CardFooter>
        <div className="flex flex-wrap gap-2">
          {note.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}
