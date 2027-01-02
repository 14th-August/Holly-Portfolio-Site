import EditorialGallery from '@/components/ui/Cards';
import { getCoversByCategory } from '@/utils/models';
import { notFound } from 'next/navigation';

/* NEEDS REFACTOR: unchanged in design since the Iris site, and nothing links
   here yet. Likely starting point for the service pages. */
export default async function GalleryCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const images = getCoversByCategory(category);

  if (!images) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background">
      <EditorialGallery images={images} actionType="route" />
    </main>
  );
}