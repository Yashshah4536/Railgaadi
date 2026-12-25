import { INDEX_MD, textFile } from "@/lib/site";

export const dynamic = "force-static";
export const GET = () => textFile(INDEX_MD, "text/markdown");
