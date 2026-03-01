'use client';

import { ChartArea, Clock, FolderKeyIcon, LaptopIcon, PenToolIcon, StarIcon, UsersIcon } from 'lucide-react';
import { ClockWidget } from '../components/clock-widget';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CardStats } from '../components/card-stats';
import { trpc } from '@/trpc/client';

export const DashboardSection = () => {
  const [item] = trpc.dashboard.getCount.useSuspenseQuery();

  return (
    <Tabs defaultValue="clock" className="w-full">
      <TabsList className="rounded-xl p-1">
        <TabsTrigger value="clock">
          <Clock /> Jam
        </TabsTrigger>
        <TabsTrigger value="count">
          <ChartArea /> Data
        </TabsTrigger>
      </TabsList>
      <TabsContent value="clock">
        <ClockWidget />
      </TabsContent>
      <TabsContent value="count" className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <CardStats title="Total Users" count={item.usersCount} icon={UsersIcon} />
          <CardStats title="Total Project" count={item.projectsCount} icon={FolderKeyIcon} />
          <CardStats title="Total Tech Stack" count={item.techStacksCount} icon={LaptopIcon} />
          <CardStats title="Total Career" count={item.careerCount} icon={PenToolIcon} />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-lg border bg-card p-4 text-card-foreground shadow-sm">
            <div className="flex flex-row items-center justify-between space-y-0 pb-2">
              <h3 className="text-sm font-medium">Average Rating</h3>
              <StarIcon className="size-4 fill-yellow-400 text-yellow-400" />
            </div>
            <div className="flex items-center gap-2">
              <p className="text-2xl font-bold">{item.reviewRating}</p>
              <p className="text-xs text-muted-foreground">of 5</p>
            </div>
          </div>
          <CardStats title="Total Review" count={item.reviewsCount} icon={PenToolIcon} />
          <div className="rounded-lg border bg-card p-4 text-card-foreground shadow-sm md:col-span-2">
            <h3 className="text-sm font-medium pb-2">Rating Distribution</h3>
            <div className="space-y-2">
              {Object.entries(item.ratingDistribution).map(([rating, count]) => (
                <div key={rating} className="flex items-center gap-2">
                  <div className="flex w-12 items-center gap-1">
                    <StarIcon className="size-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">{rating}</span>
                  </div>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 transition-all duration-300"
                      style={{
                        width: `${(count / item.reviewsCount) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-12 text-right">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
};
