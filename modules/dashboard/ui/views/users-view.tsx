import { UsersSection } from '../sections/users-section';

export const UsersView = () => {
  return (
    <div className="flex flex-col gap-y-6 pt-2.5 px-4">
      <div>
        <h1 className="text-2xl font-bold">Users</h1>
        <p className="text-xs text-muted-foreground">Kelola data pengguna Anda</p>
      </div>
      <UsersSection />
    </div>
  );
};
