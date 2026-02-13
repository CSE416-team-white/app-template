import { useGetExamples } from '../api/get-examples';

// Feature components live alongside their API hooks.
// They import from their own feature — never from another feature's internals.

export function ExamplesList() {
  const { data: examples, isLoading, error } = useGetExamples();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <ul className="space-y-2">
      {examples?.map((example) => (
        <li key={example._id} className="rounded border p-4">
          <h3 className="font-semibold">{example.title}</h3>
          <p className="text-gray-600">{example.body}</p>
        </li>
      ))}
    </ul>
  );
}
