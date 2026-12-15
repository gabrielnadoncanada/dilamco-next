import { createPageCollection } from "@/features/page-builder";
import { publicCases, getCase } from "@/data/page-builder/case-pages";

const { generateStaticParams, generateMetadata, Page } = createPageCollection({
  publicSlugs: publicCases,
  getBySlug: getCase,
  paramName: "chantier",
});
export const dynamicParams = false;
export { generateStaticParams, generateMetadata };
export default Page;
