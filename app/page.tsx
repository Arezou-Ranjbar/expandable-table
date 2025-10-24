import Table from "@/components/table/table";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-900 dark:text-gray-100 mb-8">
          قیمت آهن
        </h1>
        <div className="w-full">
          <Table />
        </div>
      </main>
    </div>
  );
}
