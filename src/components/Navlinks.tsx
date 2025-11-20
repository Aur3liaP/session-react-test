import { Link } from "react-router";

type NavLinksProps = {
    text :string,
    path? : string
};

export default function Navlinks(props: NavLinksProps) {
  if(props.path){
    return (
      <Link to={props.path}>
          <button className="flex items-center px-4 py-3 transition-colors hover:text-gray-50 hover:bg-black font-bold">
            {props.text}
          </button>
          </Link>
      )
          }
      return (
        <button className="flex items-center px-4 py-3 transition-colors hover:text-gray-50 hover:bg-black font-bold">
            {props.text}
          </button>
  );
}
