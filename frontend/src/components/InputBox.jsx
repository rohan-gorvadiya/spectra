export function InputBox({ label, onChange, placeHolder }) {
  return (
    <>
      <div className="text-sm text-left font-medium py-2">{label}</div>
      <input
        onChange={onChange}
        placeholder={placeHolder}
        className="border-2 py-1 px-2 w-full rounded-md"
      ></input>
    </>
  );
}
