import * as React from "react";

const SVGComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width ?? 8}
    height={props.height ?? 11}
    viewBox="0 0 8 11"
    fill="none"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.25957 3.54163C7.54796 3.25175 7.52848 2.79986 7.21606 2.53228L4.52165 0.224585C4.22675 -0.0279845 3.77221 -0.0279872 3.47731 0.22458L0.782836 2.53227C0.470417 2.79985 0.450933 3.25175 0.739316 3.54162C1.0277 3.83149 1.51475 3.84957 1.82717 3.582L3.22963 2.38085L3.22963 9.32087C3.22963 9.71536 3.5743 10.0352 3.99947 10.0352C4.42465 10.0352 4.76932 9.71536 4.76932 9.32087L4.76932 2.38087L6.17172 3.58199C6.48413 3.84957 6.97118 3.8315 7.25957 3.54163Z"
      fill={props.color || "white"}
    />
  </svg>
);
export default SVGComponent;
