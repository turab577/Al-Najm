import { BookA, BookOpenText, AudioLines, Brain, ScrollText, Languages, Landmark, Smile, BookOpen } from "lucide-react";

const icons = {
  "noorani-qaida": BookA,
  "quran-reading": BookOpenText,
  tajweed: AudioLines,
  hifz: Brain,
  "quran-translation": ScrollText,
  "arabic-language": Languages,
  "islamic-studies": Landmark,
  "quran-for-kids": Smile,
};

export default function CourseIcon({ slug, size = 24 }) {
  const I = icons[slug] || BookOpen;
  return <I size={size} strokeWidth={1.8} />;
}
