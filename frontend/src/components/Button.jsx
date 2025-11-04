export function Button({ label, onClick }) {
  return (
    <>
      <div className="flex justify-center">
        <button
          onClick={onClick}
          className="bg-black text-white rounded-md m-2 p-2 w-full"
          type="button"
        >
          {label}
        </button>
      </div>
    </>
  );
}
