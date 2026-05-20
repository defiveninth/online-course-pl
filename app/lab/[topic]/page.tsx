import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { labTopics } from "@/lib/lab-data";
import { Navbar } from "@/components/navbar";
import { LabTopicContent } from "@/components/lab-topic-content";

interface Props {
  params: Promise<{ topic: string }>;
}

export async function generateStaticParams() {
  return Object.keys(labTopics).map((topic) => ({ topic }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic: topicId } = await params;
  const topic = labTopics[topicId];
  if (!topic) return { title: "Табылмады - SenseLab" };
  return {
    title: `${topic.title} - SenseLab`,
    description: topic.description,
  };
}

export default async function LabTopicPage({ params }: Props) {
  const { topic: topicId } = await params;
  const topic = labTopics[topicId];
  if (!topic) notFound();

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <LabTopicContent topic={topic} />
      </main>
    </>
  );
}
