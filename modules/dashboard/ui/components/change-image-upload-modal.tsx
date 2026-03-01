import { ResponsiveModal } from '@/components/responsive-modal';
import { UploadDropzone } from '@/lib/uploadthing';
import { trpc } from '@/trpc/client';

interface ChangeImageUploadModalProps {
  projectId: string;
  imageId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ChangeImageUploadModal = ({ open, projectId, onOpenChange, imageId }: ChangeImageUploadModalProps) => {
  const utils = trpc.useUtils();

  const onUploadComplete = () => {
    utils.projectsAdmin.getMany.invalidate();
    utils.projectsAdmin.getOne.invalidate({ projectId });
    onOpenChange(false);
  };
  return (
    <ResponsiveModal title="Ganti gambar" open={open} onOpenChange={onOpenChange}>
      <UploadDropzone className="ut-label:text-lg ut-allowed-content:ut-uploading:text-red-300 ut-button:bg-blue-200" endpoint="changeImageProjectUploader" input={{ projectId, imageId }} onClientUploadComplete={onUploadComplete} />
    </ResponsiveModal>
  );
};
