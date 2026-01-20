import ECommerce from "@/components/Dashboard/E-commerce";
import { Metadata } from "next";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { getDictionary } from "@/locales/dictionary";
import DictionaryProvider from "@/locales/DictionaryProvider";

export const metadata: Metadata = {
  title:
    "Next.js E-commerce Dashboard | TailAdmin - Next.js Dashboard Template",
  description: "This is Next.js Home for TailAdmin Dashboard Template",
};

export default async function Home() {
  const dictionary = await getDictionary();
  return (
    <DictionaryProvider dictionary={dictionary}>
      <DefaultLayout>
        <ECommerce />
      </DefaultLayout>
    </DictionaryProvider>
  );
}
