import { DEFAULT_LIMIT } from '@/lib/utils';
import { UsersView } from '@/modules/dashboard/ui/views/users-view';
import { HydrateClient, trpc } from '@/trpc/server';
import { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Users',
};

const Page = async () => {
  void trpc.usersAdmin.getMany.prefetch({ limit: DEFAULT_LIMIT });

  return (
    <HydrateClient>
      <UsersView />
    </HydrateClient>
  );
};

export default Page;
