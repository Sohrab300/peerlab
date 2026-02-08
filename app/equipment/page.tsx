import Link from "next/link";

async function getEquipment() {
  // This fetches your internal API route from the server. In Next's server components
  // a relative fetch to an internal route works (it goes through Next's server routing).
  // If you later move to direct DB calls, replace this with direct Supabase/Prisma calls.
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/equipment`,
  );
  // If using relative fetch works in your Next version, you can simply do: fetch('/api/equipment')
  if (!res.ok) throw new Error("Failed to fetch equipment");
  return res.json();
}

export default async function EquipmentList() {
  const data = await getEquipment();

  return (
    <div className="py-12">
      <h2 className="text-2xl font-semibold mb-4">Equipment Catalog</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {data.map((item: any) => (
          <div key={item.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{item.name}</h3>
            <p className="text-sm text-slate-600">{item.description}</p>
            <div className="mt-3 flex justify-between items-center">
              <div className="text-sm">Qty: {item.quantity}</div>
              <Link href={`/equipment/${item.id}`} className="text-indigo-600">
                View
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
