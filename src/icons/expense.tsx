import * as React from "react";
import { IIconProps } from "types";

const ExpenseSvg = (props: IIconProps) => (
  <svg
    width={props.width || 16}
    height={props.height || 16}
    fill="none"
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M2.667 1.994A.667.667 0 0 0 2 2.66v8.667a2.667 2.667 0 0 0 2.667 2.667h8.666a.667.667 0 0 0 0-1.334H4.667a1.333 1.333 0 0 1-1.334-1.333V2.66a.667.667 0 0 0-.666-.666Zm6.666 1.333V4.66h2.375L9.854 6.514a.681.681 0 0 1-.333.146H8.479c-.439 0-.981.21-1.292.521L4.854 9.514a.686.686 0 0 0 0 .959c.13.13.309.187.48.187.17 0 .348-.057.479-.187L8.146 8.14a.681.681 0 0 1 .333-.146h1.042c.439 0 .981-.21 1.292-.521l1.854-1.854v2.375H14v-4a.667.667 0 0 0-.667-.667h-4Z"
      fill={props.color || "#000"}
    />
  </svg>
);

export default ExpenseSvg;
