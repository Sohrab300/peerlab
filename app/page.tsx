import Link from "next/link";

export default function Home() {
  return (
    <div className="py-12">
      <div className=" rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-2">PeerLab</h2>
        <p className="mb-4">
          Student equipment lending and reservation system — demo scaffold.
        </p>

        <div className="flex gap-3">
          <Link
            href="/equipment"
            className="px-4 py-2 bg-indigo-600 text-white rounded"
          >
            Browse Equipment
          </Link>
          <a
            className="px-4 py-2 border rounded"
            href="https://app.supabase.com"
          >
            Open Supabase
          </a>
        </div>
      </div>
    </div>
  );
}
