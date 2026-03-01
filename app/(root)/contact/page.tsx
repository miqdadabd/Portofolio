import { ContactView } from '@/modules/contact/ui/views/contact-view';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
};

const Page = () => {
  return <ContactView />;
};

export default Page;
