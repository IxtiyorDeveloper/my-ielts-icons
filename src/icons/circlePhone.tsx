import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const CirclePhoneSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 24}
    height={props.height || 24}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.651 14.345c2.183 2.184 4.95 3.576 6.594 1.938l.4-.399a1.201 1.201 0 0 0-.16-1.84c-.39-.271-.808-.562-1.27-.887a1.213 1.213 0 0 0-1.548.128l-.45.448a9.67 9.67 0 0 1-1.627-1.322l-.002-.002a9.63 9.63 0 0 1-1.322-1.626l.448-.451c.412-.414.463-1.07.128-1.548-.326-.462-.617-.88-.887-1.269a1.203 1.203 0 0 0-1.84-.16l-.399.399c-1.637 1.645-.246 4.409 1.937 6.594"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default CirclePhoneSvg;
