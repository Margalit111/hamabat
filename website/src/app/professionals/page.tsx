import type { Metadata } from "next";
import CourseGroupPage from "@/components/CourseGroupPage";

export const metadata: Metadata = {
  title: "הכשרות לנשות מקצוע",
  description: "קורסים והכשרות מקצועיות לנשות מקצוע במרכז המבט.",
  alternates: { canonical: "/professionals/" },
};

export default function Page() {
  return (
    <CourseGroupPage
      group="professionals"
      title="קורסים"
      highlight="והכשרות"
    />
  );
}
