import * as React from "react";
const SVGComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M7.59667 11.8223C4.635 12.2123 2.5 13.2998 2.5 14.5831C2.5 16.1939 5.8575 17.4998 10 17.4998C14.1425 17.4998 17.5 16.1939 17.5 14.5831C17.5 13.2998 15.365 12.2123 12.4033 11.8223"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M15 6.52685C15 3.84268 12.7617 1.66602 10 1.66602C7.23833 1.66602 5 3.84268 5 6.52685C5 10.1727 10 14.166 10 14.166C10 14.166 15 10.1727 15 6.52685Z"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.1782 5.48816C11.8291 6.13903 11.8291 7.19431 11.1782 7.84518C10.5273 8.49605 9.47204 8.49605 8.82116 7.84518C8.17029 7.19431 8.17029 6.13903 8.82116 5.48816C9.47204 4.83728 10.5273 4.83728 11.1782 5.48816"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default SVGComponent;
