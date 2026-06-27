import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import { parseCSV } from "@/src/lib/csvParser";
import DelegateProfilePage from "@/src/pages/DelegateProfilePage";

export async function generateStaticParams() {
  const filePath = path.join(process.cwd(), "src", "data", "delegates.csv");
  const csvText = fs.readFileSync(filePath, "utf-8");
  const parsedData = parseCSV(csvText);

  return parsedData.map((item) => ({
    slug: item.slug || "",
  }));
}

type Params = Promise<{ slug: string }> | { slug: string };

export default async function Page(props: { params: Params }) {
  const params = await props.params;
  const slug = params.slug;

  const filePath = path.join(process.cwd(), "src", "data", "delegates.csv");
  const csvText = fs.readFileSync(filePath, "utf-8");
  const parsedData = parseCSV(csvText);

  const delegates = parsedData.map((item) => ({
    slug: item.slug || "",
    fullname: item.fullname || "",
    moniker: item.moniker || "",
    problem_solved: item.problem_solved || "",
    categories: item.categories || "",
    linkedin: item.linkedin || "",
    image_path: item.image_path || "",
    introduction: item.introduction || "",
    q1: item.q1 || "",
    q2: item.q2 || "",
    q3: item.q3 || "",
    q4: item.q4 || "",
    q5: item.q5 || "",
    added_time: item.added_time || "",
    referrer_name: item.referrer_name || "",
    task_owner: item.task_owner || "",
  }));

  const delegate = delegates.find((d) => d.slug === slug);

  if (!delegate) {
    notFound();
  }

  return <DelegateProfilePage delegate={delegate} />;
}
