type NavLinksProps = {
    text :string,
    path : string
};

export default function Navlinks(props: NavLinksProps) {
  return (
      <button className="flex items-center px-4 py-3 transition-colors hover:text-gray-700 hover:bg-gray-50 font-bold">
        {props.text}
      </button>
  );
}
