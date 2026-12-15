import type { ProductSpecificationsData } from '../content'

export function ProductSpecifications({ title, specifications }: { title: string; specifications: ProductSpecificationsData }) {
  const hasMultipleGradeColumns = specifications.columns.length > 2
  const minTableWidth = hasMultipleGradeColumns ? 'min-w-[1200px] xl:min-w-full' : 'min-w-[560px]'
  const firstColumnWidth = hasMultipleGradeColumns ? 'w-[15%]' : 'w-1/3'
  const cellPadding = hasMultipleGradeColumns ? 'px-3 py-3.5 text-[13px]' : 'px-5 py-3.5'
  const tableContainerWidth = hasMultipleGradeColumns ? 'max-w-full' : 'max-w-[680px]'

  return (
    <div className={`mx-auto mt-14 overflow-x-auto rounded-[18px] border border-line bg-shell ${tableContainerWidth}`} tabIndex={0} role="region" aria-label={`${title} specifications`}>
      <table className={`w-full ${minTableWidth} text-left text-[15px]`}>
        <caption className="sr-only">{title} specifications</caption>
        <thead className="bg-sand text-[13px] text-muted">
          <tr>
            {specifications.columns.map((column, index) => (
              <th
                key={column}
                scope="col"
                className={`${cellPadding} font-medium ${hasMultipleGradeColumns ? 'text-center' : ''} ${index === 0 ? firstColumnWidth : ''}`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {specifications.rows.map(({ label, cells }) => (
            <tr key={label} className="even:bg-sand/40 hov:bg-sand/60">
              <th scope="row" className="px-5 py-3.5 font-medium text-ink">
                {label}
              </th>
              {cells.map((cell, index) => (
                <td key={index} colSpan={cell.colSpan} className={`${cellPadding} text-muted ${hasMultipleGradeColumns ? 'text-center' : ''}`}>
                  {cell.value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
