import * as React from "react";
import { IIconProps } from "types";

const SendSms = (props: IIconProps) => (
  <svg
    width={props.width || 80}
    height={props.height || 80}
    fill="none"
    viewBox="0 0 80 80"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M10 23.335H6.665M13.333 13.335H6.666"
      stroke={props.color || "#fff"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M58.124 53.332H22.83c-5.36 0-9.203-5.167-7.663-10.3l7.2-24a8.001 8.001 0 0 1 7.663-5.7h35.297c5.36 0 9.203 5.167 7.663 10.3l-7.2 24a8.005 8.005 0 0 1-7.666 5.7Z"
      stroke={props.color || "#fff"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.8 49.066 39 33.633M47.37 33.504l16.9 16.9M56.667 66.667H10M23.99 16.121 40 34.801a3.333 3.333 0 0 0 4.32.643l28.04-17.826"
      stroke={props.color || "#fff"}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SendSms;
