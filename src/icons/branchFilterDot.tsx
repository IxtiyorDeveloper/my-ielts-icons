import * as React from "react";
const SVGComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    width={props.width || 20}
    height={props.height || 22}
    viewBox="0 0 20 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M7.59667 13.8223C4.635 14.2123 2.5 15.2998 2.5 16.5831C2.5 18.1939 5.8575 19.4998 10 19.4998C14.1425 19.4998 17.5 18.1939 17.5 16.5831C17.5 15.2998 15.365 14.2123 12.4033 13.8223"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M15 8.52685C15 5.84268 12.7617 3.66602 10 3.66602C7.23833 3.66602 5 5.84268 5 8.52685C5 12.1727 10 16.166 10 16.166C10 16.166 15 12.1727 15 8.52685Z"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.1782 7.48816C11.8291 8.13903 11.8291 9.19431 11.1782 9.84518C10.5273 10.4961 9.47204 10.4961 8.82116 9.84518C8.17029 9.19431 8.17029 8.13903 8.82116 7.48816C9.47204 6.83728 10.5273 6.83728 11.1782 7.48816"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect x={11} width={8} height={8} rx={4} fill={props.fill || "#E92857"} />
  </svg>
);
export default SVGComponent;
