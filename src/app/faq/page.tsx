import { Metadata } from 'next';
import FaqClient from './FaqClient';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | Wicked Smokes',
  description: 'Find answers to common questions about Wicked Smokes, including our shipping policies, age verification, return policy, and THCA flower legality.',
  openGraph: {
    title: 'Frequently Asked Questions | Wicked Smokes',
    description: 'Find answers to common questions about Wicked Smokes, including our shipping policies, age verification, return policy, and THCA flower legality.',
  }
};

export default function FaqPage() {
  return <FaqClient />;
}
