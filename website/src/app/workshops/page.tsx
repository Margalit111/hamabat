import type { Metadata } from "next";
import BreadcrumbLd from "@/components/BreadcrumbLd";
import CourseGroupPage from "@/components/CourseGroupPage";

export const metadata: Metadata = {
  title: "קורסים וסדנאות לפני ואחרי לידה",
  description: "סדנאות וקורסים לשיקום גופני לנשים לפני ואחרי לידה, עם ליווי צוות המומחיות של מכון המבט.",
  alternates: { canonical: "/workshops/" },
};

export default function Page() {
  return (
    <>
    <BreadcrumbLd name="קורסים וסדנאות לפני ואחרי לידה" path="/workshops/" />
    <CourseGroupPage
      group="workshops"
      title="סדנאות לשיקום גופני"
      highlight="לפני ואחרי לידה"
    />
    </>
  );
}
