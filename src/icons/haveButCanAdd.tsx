import * as React from "react";
import { IIconProps } from "types";

function HaveButCanAddSvg(props: IIconProps) {
  return (
    <svg
      width={34}
      height={34}
      viewBox="0 0 34 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <circle cx={17} cy={17} r={17} fill="#6084FF" />
      <path
        transform="translate(7.084 7.082)"
        fill="#6084FF"
        d="M0 0H19.8333V19.8333H0z"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M19.218 10.933c-.913-1.827-3.521-1.827-4.435 0L9.827 20.85c-.824 1.649.375 3.588 2.218 3.588h9.911c1.843 0 3.042-1.94 2.218-3.588l-4.956-9.916zm-3.044 3.587a.826.826 0 011.653 0v3.306a.826.826 0 01-1.653 0V14.52zm0 5.785a.826.826 0 111.653 0 .826.826 0 01-1.653 0z"
        fill="#FCFCFD"
      />
    </svg>
  );
}

export default HaveButCanAddSvg;
