import * as React from "react";

const SvgComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width ?? 10}
    height={props.height ?? 11}
    viewBox="0 0 10 11"
    fill="none"
    {...props}
  >
    <path
      fill={props.color ?? "#E92857"}
      d="M8.46 1.175 5 4.635l-3.46-3.46a.612.612 0 0 0-.865.865l3.46 3.46-3.46 3.46a.612.612 0 0 0 .865.865L5 6.365l3.46 3.46a.612.612 0 0 0 .865-.865L5.865 5.5l3.46-3.46a.612.612 0 0 0-.865-.865Z"
    />
    <path
      fill={props.color ?? "#E92857"}
      fillRule="evenodd"
      d="M.545 2.17A.795.795 0 0 1 1.67 1.045L5 4.375l3.33-3.33A.795.795 0 0 1 9.455 2.17L6.125 5.5l3.33 3.33A.795.795 0 0 1 8.33 9.955L5 6.625l-3.33 3.33A.795.795 0 0 1 .545 8.83l3.33-3.33-3.33-3.33Zm.26-.865a.428.428 0 0 0 0 .605l3.59 3.59-3.59 3.59a.428.428 0 0 0 .605.605L5 6.105l3.59 3.59a.428.428 0 0 0 .605-.605L5.605 5.5l3.59-3.59a.428.428 0 0 0-.605-.605L5 4.895l-3.59-3.59a.428.428 0 0 0-.605 0Z"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgComponent;
