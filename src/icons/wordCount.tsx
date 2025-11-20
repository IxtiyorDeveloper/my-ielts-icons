import * as React from "react";

const SVGComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width ?? 16}
    height={props.height ?? 15}
    viewBox="0 0 16 15"
    fill="none"
    {...props}
  >
    <path
      d="M5.6761 14.3617H3.50474C2.30553 14.3617 1.33337 13.3895 1.33337 12.1903V3.50486C1.33337 2.30565 2.30553 1.3335 3.50474 1.3335H12.1902C13.3894 1.3335 14.3615 2.30565 14.3615 3.50486V5.67622"
      stroke={props.color ?? "#777E90"}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9.81695 14.1497C9.68125 14.2854 9.49718 14.3617 9.30523 14.3617H7.8468V12.9033C7.8468 12.7113 7.92313 12.5273 8.05887 12.3916L12.3466 8.10024C12.5802 7.86661 12.897 7.73535 13.2274 7.73535C13.5578 7.73535 13.8747 7.86661 14.1083 8.10024V8.10024C14.3421 8.33375 14.4735 8.65064 14.4735 8.98109C14.4735 9.31154 14.3421 9.62843 14.1083 9.86194L9.81695 14.1497Z"
      stroke={props.color ?? "#777E90"}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10.7543 9.70215L12.5131 11.461"
      stroke={props.color ?? "#777E90"}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.7587 10.2124L14.4102 10.8638V10.8638C14.7531 11.2074 14.7531 11.7637 14.4102 12.1073L13.6219 12.8962"
      stroke={props.color ?? "#777E90"}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5.85852 7.12264H9.29651"
      stroke={props.color ?? "#777E90"}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5.85852 4.31795H10.7441"
      stroke={props.color ?? "#777E90"}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3.59786 7.21311C3.64782 7.21311 3.68833 7.1726 3.68833 7.12264C3.68833 7.07267 3.64782 7.03216 3.59786 7.03216C3.54789 7.03216 3.50738 7.07267 3.50738 7.12264C3.50738 7.1726 3.54789 7.21311 3.59786 7.21311"
      stroke={props.color ?? "#777E90"}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3.59786 4.40842C3.64782 4.40842 3.68833 4.36792 3.68833 4.31795C3.68833 4.26798 3.64782 4.22747 3.59786 4.22747C3.54789 4.22747 3.50738 4.26798 3.50738 4.31795C3.50738 4.36792 3.54789 4.40842 3.59786 4.40842"
      stroke={props.color ?? "#777E90"}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5.85852 9.92781H7.12515"
      stroke={props.color ?? "#777E90"}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3.59786 10.0183C3.64782 10.0183 3.68833 9.97778 3.68833 9.92781C3.68833 9.87784 3.64782 9.83734 3.59786 9.83734C3.54789 9.83734 3.50738 9.87784 3.50738 9.92781C3.50738 9.97778 3.54789 10.0183 3.59786 10.0183"
      stroke={props.color ?? "#777E90"}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default SVGComponent;
