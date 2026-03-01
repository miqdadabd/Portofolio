import { ResponsiveModal } from '@/components/responsive-modal';
import { UploadDropzone } from '@/lib/uploadthing';
import { trpc } from '@/trpc/client';

interface ChangeThumbnailUploadModalProps {
  projectId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ChangeThumbnailUploadModal = ({ open, projectId, onOpenChange }: ChangeThumbnailUploadModalProps) => {
  const utils = trpc.useUtils();

  const onUploadComplete = () => {
    utils.projectsAdmin.getMany.invalidate();
    utils.projectsAdmin.getOne.invalidate({ projectId });
    onOpenChange(false);
  };
  return (
    <ResponsiveModal title="Ganti thumbnail" open={open} onOpenChange={onOpenChange}>
      <UploadDropzone className="ut-label:text-lg ut-allowed-content:ut-uploading:text-red-300 ut-button:bg-blue-200" endpoint="changeThumbnailProjectUploader" input={{ projectId }} onClientUploadComplete={onUploadComplete} />
    </ResponsiveModal>
  );
};
