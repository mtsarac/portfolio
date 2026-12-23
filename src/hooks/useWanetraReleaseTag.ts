import { useEffect, useState } from 'react'
import { fetchLatestReleaseTag } from '../features/projects/wanetraRelease'

let releaseTagRequest: Promise<string | null> | undefined

function requestReleaseTag(): Promise<string | null> {
  releaseTagRequest ??= fetchLatestReleaseTag()
  return releaseTagRequest
}

export function useWanetraReleaseTag(): string | null {
  const [releaseTag, setReleaseTag] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true
    void requestReleaseTag().then((tag) => {
      if (isMounted) setReleaseTag(tag)
    })
    return () => {
      isMounted = false
    }
  }, [])

  return releaseTag
}
