import { LLMS_FULL_TXT, textFile } from "@/lib/site";

export const dynamic = "force-static";
export const GET = () => textFile(LLMS_FULL_TXT);
