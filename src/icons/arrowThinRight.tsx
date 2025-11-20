import * as React from "react";

const SVGComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    width={props.width  ?? 20}
    height={props.width  ?? 20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11.1362 5.30301C11.4291 5.01012 11.9039 5.01012 12.1968 5.30301L16.3635 9.46968C16.5042 9.61033 16.5832 9.8011 16.5832 10C16.5832 10.1989 16.5042 10.3897 16.3635 10.5303L12.1968 14.697C11.9039 14.9899 11.4291 14.9899 11.1362 14.697C10.8433 14.4041 10.8433 13.9292 11.1362 13.6363L14.0225 10.75H4.1665C3.75229 10.75 3.4165 10.4142 3.4165 10C3.4165 9.5858 3.75229 9.25001 4.1665 9.25001H14.0225L11.1362 6.36367C10.8433 6.07078 10.8433 5.59591 11.1362 5.30301Z"
      fill={props.color ?? "#23262F"}
    />
  </svg>
);
export default SVGComponent;
