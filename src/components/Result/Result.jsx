export default function Result({ data }) {
  if (!data) return null;

  return (
    <div className="max-w-5xl w-full mx-auto my-4 rounded ">
      <div className="p-4 text-lg bg-white/5 border border-white/10 rounded-2xl text-gray-300 whitespace-pre-wrap">
      <h1 className=" text-3xl text-purple-500 py-4 " >Result : </h1>
        {data}
      </div>
    </div>
  );
}
