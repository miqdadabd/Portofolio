import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  value: number;
  onChange: (value: number) => void;
}

export const StarRating = ({ value, onChange }: StarRatingProps) => {
  const [hoverValue, setHoverValue] = useState(0);

  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn('w-6 h-6 cursor-pointer transition-colors', (hoverValue || value) >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300')}
          onMouseEnter={() => setHoverValue(star)}
          onMouseLeave={() => setHoverValue(0)}
          onClick={() => onChange(star)}
        />
      ))}
      <span className="ml-2 text-sm text-gray-300">{value > 0 ? `${value} star${value !== 1 ? 's' : ''}` : 'Select rating'}</span>
    </div>
  );
};
