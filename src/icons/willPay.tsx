import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const WillPay: FC<IIconProps> = (props) => (
  <svg
    {...props}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 18 18"
  >
    <path
      clipRule="evenodd"
      d="M4.657 15.508H3.21a.724.724 0 0 1-.724-.723v-4.343c0-.399.325-.723.724-.723h1.447c.4 0 .724.324.724.723v4.342c0 .4-.324.724-.724.724Z"
      stroke={props.color || "#353945"}
      strokeWidth={1.184}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.723 12.617h1.688c.314 0 .618-.102.869-.29l1.748-1.311a1.097 1.097 0 0 1 1.433.102v0a1.095 1.095 0 0 1 0 1.55l-1.5 1.5c-.404.404-.92.68-1.48.792l-2.12.424c-.42.084-.854.074-1.27-.03l-1.918-.48a2.863 2.863 0 0 0-.7-.086H5.38"
      stroke={props.color || "#353945"}
      strokeWidth={1.184}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.723 12.614h1.075c.605 0 1.096-.491 1.096-1.097v-.22c0-.502-.342-.94-.83-1.062L9.405 9.82a3.405 3.405 0 0 0-.824-.101v0c-.67 0-1.327.198-1.885.57l-1.315.877M12.74 4.047A2.054 2.054 0 1 1 9.837 6.95a2.054 2.054 0 0 1 2.905-2.904"
      stroke={props.color || "#353945"}
      strokeWidth={1.184}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10.903 3.469a2.038 2.038 0 0 0-.57-1.118A2.054 2.054 0 1 0 9.266 5.82"
      stroke={props.color || "#353945"}
      strokeWidth={1.184}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default WillPay;
