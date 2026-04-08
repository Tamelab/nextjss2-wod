import Link from 'next/link';

const StuffItemAdmin = ({
  id,
  name,
  quantity,
  condition,
  category,
  owner,
}: {
  id: number;
  name: string;
  quantity: number;
  condition: string;
  category: string;
  owner: string;
}) => (
  <tr>
    <td>{name}</td>
    <td>{quantity}</td>
    <td>{condition}</td>
    <td>{category}</td>
    <td>{owner}</td>
    <td>
      <Link href={`/edit/${id}`}>Edit</Link>
    </td>
  </tr>
);

export default StuffItemAdmin;