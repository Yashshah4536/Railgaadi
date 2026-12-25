import { LLMS_TXT, textFile } from "@/lib/site";

export const dynamic = "force-static";
export const GET = () => textFile(LLMS_TXT);
