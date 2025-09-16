import { PointType } from "../types/type";

interface TableDataProps {
    data: PointType[];
    loading: boolean;
    selectedId: number | null;
    onSelect: (id: number) => void;
}

export default function TableData({
    data,
    loading,
    selectedId,
    onSelect,
}: TableDataProps) {
    return (
        <div className="overflow-hidden rounded-lg shadow-sm border border-gray-200">
            <table className="min-w-full border-collapse">
                {/* Header */}
                <thead style={{ backgroundColor: "#939bb1" }} className="sticky top-0 z-10">
                    <tr className="text-left text-white text-sm font-semibold uppercase tracking-wide">
                        <th className="px-4 py-3 border-b border-gray-200">No</th>
                        <th className="px-4 py-3 border-b border-gray-200">ID</th>
                        <th className="px-4 py-3 border-b border-gray-200">Operator</th>
                        <th className="px-4 py-3 border-b border-gray-200">RSRQ</th>
                        <th className="px-4 py-3 border-b border-gray-200">Latitude</th>
                        <th className="px-4 py-3 border-b border-gray-200">Longitude</th>
                    </tr>
                </thead>
            </table>

            {/* Body */}
            <div className="max-h-[400px] overflow-y-auto">
                <table className="min-w-full border-collapse">
                    <tbody className="bg-white text-gray-700 text-sm">
                        {data.length > 0 &&
                            data.map((p, idx) => (
                                <tr
                                    key={p.id}
                                    onClick={() => onSelect(p.id)}
                                    className={`cursor-pointer border-b border-gray-200 transition-colors ${p.id === selectedId ? "bg-blue-100" : "hover:bg-gray-50"
                                        }`}
                                >
                                    <td className="px-4 py-3">{idx + 1}</td>
                                    <td className="px-4 py-3">{p.id}</td>
                                    <td className="px-4 py-3">{p.operator}</td>
                                    <td className="px-4 py-3">{p.rsrq}</td>
                                    <td className="px-4 py-3">{p.lat.toFixed(6)}</td>
                                    <td className="px-4 py-3">{p.lng.toFixed(6)}</td>
                                </tr>
                            ))}

                        {!loading && data.length === 0 && (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-4 py-6 text-center text-gray-500 text-sm"
                                >
                                    No points for selected operator.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
