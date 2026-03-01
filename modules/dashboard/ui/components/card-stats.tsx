import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';
import { IconType } from 'react-icons/lib';

interface CardStatsProps {
  title: string;
  icon: LucideIcon | IconType;
  count: number;
}

export const CardStats = ({ title, count, icon: Icon }: CardStatsProps) => {
  return (
    <Card>
      <CardContent>
        <div className="flex flex-row items-center justify-between space-y-0 pb-2">
          <h3 className="text-sm font-medium">{title}</h3>
          <Icon className="size-4" />
        </div>
        <p className="text-2xl font-bold">{count}</p>
      </CardContent>
    </Card>
  );
};
