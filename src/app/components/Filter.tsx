
interface FilterProps {
  operators: string[];
  selected: string;
  onChange: (val: string) => void;
}

export default function Filter({
operators,
  selected,
  onChange,
}: FilterProps) {
  return (
    <div className="mb-6 flex items-center gap-4">
      {/* <label htmlFor="operator" className="text-sm font-medium text-gray-700">
        Operator
      </label> */}
      <select
        id="operator"
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        className="px-4 py-2 rounded-lg border border-gray-300 bg-white shadow-sm 
                   text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        {operators.map((op) => (
          <option key={op} value={op}>
            {op}
          </option>
        ))}
      </select>
    </div>
  )
}
