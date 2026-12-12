import type { Metadata } from "next";
import BreadcrumbLd from "@/components/BreadcrumbLd";
import CourseGroupPage from "@/components/CourseGroupPage";

export const metadata: Metadata = {
  title: "הכשרות לנשות מקצוע",
  description: "קורסים והכשרות מקצועיות לנשות מקצוע במרכז המבט.",
  alternates: { canonical: "/professionals/" },
};

export default function Page() {
  return (
    <>
    <BreadcrumbLd name="הכשרות לנשות מקצוע" path="/professionals/" />
    <CourseGroupPage
      group="professionals"
      title="קורסים"
      highlight="והכשרות"
    />
    </>
  );
}
