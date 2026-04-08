import Link from 'next/link';

const StuffItem = ({
  id,
  name,
  quantity,
  condition,
  category,
}: {
  id: number;
  name: string;
  quantity: number;
  condition: string;
  category: string;
}) => (
  <tr>
    <td>{name}</td>
    <td>{quantity}</td>
    <td>{condition}</td>
    <td>{category}</td>
    <td>
      <Link href={`/edit/${id}`}>Edit</Link>
    </td>
  </tr>
);

export default StuffItem;