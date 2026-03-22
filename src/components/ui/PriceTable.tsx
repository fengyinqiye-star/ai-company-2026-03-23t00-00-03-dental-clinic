import { PriceItem } from '@/types';

type PriceTableProps = {
  items: PriceItem[];
};

export default function PriceTable({ items }: PriceTableProps) {
  return (
    <div className="overflow-hidden rounded-card border border-gray-200">
      <table className="w-full">
        <thead>
          <tr className="bg-mint-50">
            <th className="px-4 py-3 text-left text-sm font-medium text-text-primary">施術内容</th>
            <th className="px-4 py-3 text-right text-sm font-medium text-text-primary">費用目安</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index} className="border-t border-gray-100">
              <td className="px-4 py-3 text-sm text-text-primary">{item.name}</td>
              <td className="px-4 py-3 text-right text-sm font-medium text-text-primary">
                {item.price}
                {item.note && (
                  <span className="ml-1 text-xs text-text-muted">({item.note})</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
