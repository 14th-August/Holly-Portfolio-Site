// app/collections/[modelId]/page.tsx
import { getPhotosByModel, getModelName } from '@/utils/models';
import EditorialGallery from '@/components/ui/Cards';
import { notFound } from 'next/navigation';

/* NEEDS REFACTOR: unchanged in design since the Iris site. Only reached from the
   gallery pages, which nothing links to yet. */
export default async function CollectionPage({
  params,
}: {
  params: Promise<{ modelId: string }>;
}) {
  const { modelId } = await params;
  const images = getPhotosByModel(modelId);

  if (!images) notFound();

  return (
    <main className="min-h-screen bg-background">
      <h1 className="text-center text-foreground uppercase tracking-[0.3em] pt-16 ">
        
        {getModelName(modelId)}
      </h1>
      <EditorialGallery images={images} actionType="lightbox" showLabels={false} />
    </main>
  );
}