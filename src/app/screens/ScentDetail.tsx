import { useParams, useNavigate } from 'react-router';

export default function ScentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="bg-paper relative size-full h-full">
      <div className="flex flex-col items-center justify-center h-[calc(100%-80px)] gap-4">
        <h1 className="text-4xl text-ink font-medium">Scent Detail</h1>
        <p className="text-lg text-ink">Scent ID: {id}</p>
        <button onClick={() => navigate(-1)} className="bg-ink text-white px-6 py-2 rounded-full">
          Go Back
        </button>
      </div>
    </div>
  );
}
