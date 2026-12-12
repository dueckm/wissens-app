import { Fragment } from 'react'
import { mapInfo } from '.'

/** Quellen einer Karte als Links, z.B. «swisstopo · BAFU · Natural Earth». */
export function MapCredits({ mapId }: { mapId: string }) {
  return mapInfo(mapId).credits.map((credit, index) => (
    <Fragment key={credit.url}>
      {index > 0 && ' · '}
      <a href={credit.url} target="_blank" rel="noreferrer">
        {credit.label}
      </a>
    </Fragment>
  ))
}
