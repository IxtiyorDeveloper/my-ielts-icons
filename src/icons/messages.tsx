import * as React from 'react'
import { IIconProps } from '../types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M6.85 8.333a2.316 2.316 0 012.317-2.316h6.666a2.316 2.316 0 012.317 2.316v5a2.316 2.316 0 01-2.317 2.317h-.183v1.85a.65.65 0 01-1.04.52l-3.16-2.37H9.167a2.316 2.316 0 01-2.317-2.317v-5zm2.317-1.016c-.562 0-1.017.454-1.017 1.016v5c0 .562.455 1.017 1.017 1.017h2.5a.65.65 0 01.39.13l2.293 1.72V15a.65.65 0 01.65-.65h.833c.562 0 1.017-.455 1.017-1.017v-5c0-.562-.455-1.016-1.017-1.016H9.167z'
        fill={props.color || '#23262F'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M4.167 3.983c-.562 0-1.017.455-1.017 1.017v5c0 .562.455 1.017 1.017 1.017H5a.65.65 0 01.65.65v1.285l1.49-.993a.65.65 0 01.72 1.082l-2.5 1.666a.65.65 0 01-1.01-.54v-1.85h-.183A2.316 2.316 0 011.85 10V5a2.316 2.316 0 012.317-2.317h7.5A2.316 2.316 0 0113.983 5v1.667a.65.65 0 11-1.3 0V5c0-.562-.454-1.017-1.016-1.017h-7.5z'
        fill={props.color || '#23262F'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M9.84 10.344a.692.692 0 11.978.979.692.692 0 01-.978-.979zM12.01 10.344a.692.692 0 11.98.979.692.692 0 01-.98-.979zM14.182 10.344a.692.692 0 11.978.978.692.692 0 01-.978-.978z'
        fill={props.color || '#23262F'}
      />
    </svg>
  )
}

export default SvgComponent
