'use client';

import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { FormCareer } from './form-career';
import { CustomModal } from './custom-modal';

interface CareersModalProps {
  careerId?: string;
  title?: string | null;
  company?: string | null;
  period?: string | null;
  work?: 'onsite' | 'freelance' | 'remote' | 'fulltime' | 'part time' | undefined;
  career?: 'study' | 'work' | 'graduate' | undefined;
}

export const CareersModal = ({ careerId, ...props }: CareersModalProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <CustomModal title={careerId ? 'Update karir' : 'Tambah karir'} open={open} onOpenChange={setOpen}>
        <FormCareer careerId={careerId} onClose={() => setOpen(false)} {...props} />
      </CustomModal>
      <Button type="button" variant={careerId ? 'default' : 'outline'} onClick={() => setOpen(true)} className="w-fit">
        {careerId ? 'Update' : 'Buat'}
      </Button>
    </>
  );
};
