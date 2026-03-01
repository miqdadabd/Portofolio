import { ResponsiveModal } from '@/components/responsive-modal';
import { UploadDropzone } from '@/lib/uploadthing';
import { trpc } from '@/trpc/client';

interface AddImageUploadModalProps {
  projectId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AddImageUploadModal = ({ open, projectId, onOpenChange }: AddImageUploadModalProps) => {
  const utils = trpc.useUtils();

  const onUploadComplete = () => {
    utils.projectsAdmin.getMany.invalidate();
    utils.projectsAdmin.getOne.invalidate({ projectId });
    onOpenChange(false);
  };
  return (
    <ResponsiveModal title="Unggah gambar" open={open} onOpenChange={onOpenChange}>
      <UploadDropzone className="ut-label:text-lg ut-allowed-content:ut-uploading:text-red-300 ut-button:bg-blue-200" endpoint="addImageProjectUploader" input={{ projectId }} onClientUploadComplete={onUploadComplete} />
    </ResponsiveModal>
  );
};
