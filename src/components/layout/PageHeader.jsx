import { useLocation, useParams } from "react-router-dom";

export default function PageHeader({title}) {
  const params = useParams();
  const location = useLocation();

    const formatHeader = (str) => {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1,str.length);
  };
console.log(params.categoryName);
  const header = params.categoryName ? formatHeader(params.categoryName)
  : formatHeader(location.pathname.split("/")[1]) || title;

  return (
    <h1 className="text-xl font-semibold text-gray-800">
      {header}
    </h1>
  );
}
